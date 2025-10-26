'use client';

import React, { useEffect, useState } from 'react';
import { FiMail, FiPhone } from 'react-icons/fi';
import { IoReturnUpBack } from 'react-icons/io5';
import { Button, Form, Input, InputNumber, message, Radio } from 'antd';
import { RadioChangeEvent } from 'antd/lib';
import cookies from 'js-cookie';

import { ReceiveTokenChannel } from '@/gql/graphql';
import { useConfirmableConfirmMutation } from '@/gql/mutation/confirmation/confirm.generated';
import { usePasswordForgetMutation } from '@/gql/mutation/user/passwordForget.generated';
import { formatNumberWithSeparator } from '@/utils/helper/formatNumber';
import { useInterval } from '@/utils/hooks';
import { useOTP } from '@/utils/hooks/otp/useOTP';
import useLocalStorage from '@/utils/hooks/useLocalStorage';
import { email, required } from '@/utils/rules';
import Link from 'next/link'

const delayMs = 1000;
const otpWaitTimeInSeconds = 120;

export default function Step0_GetToken({
  confirmableId,
  setConfirmableId,
  setConfirmationId,
}: {
  confirmableId: string | null;
  setConfirmableId: (confirmableId: string) => void;
  setConfirmationId: (confirmationId: string) => void;
}) {
  const [form] = Form.useForm();
  const [seconds, setSeconds] = useState(otpWaitTimeInSeconds);
  const [storageOtpSeconds, setStorageOtpSeconds] = useLocalStorage('otpSeconds', otpWaitTimeInSeconds);
  const [startInterval, setStartInterval] = useState(false);
  const cookieIdentity = cookies.get('identity') || '';
  const cookieConfirmableId = cookies.get('confirmableId') || '';
  const cookieChannel = cookies.get('channel') || 'email';

  const [userPhone, setUserPhone] = useState<number | null>();
  const [userEmail, setEmail] = useState<string>();
  const [channel, setChannel] = useState('email');
  const [sentOpt, setSentOpt] = useState(false);
  const handleChannelOnChange = (e: RadioChangeEvent) => {
    setChannel(e.target.value);
  };

  useEffect(() => {
    if (cookieConfirmableId) setConfirmableId(cookieConfirmableId);

    if (cookieChannel && cookieIdentity) {
      if (cookieChannel === 'phone') {
        setUserPhone(Number(cookieIdentity));
        setChannel(cookieChannel);
      }
      if (cookieChannel === 'email') {
        setEmail(cookieIdentity);
        setChannel(cookieChannel);
      }
    }

    if (sentOpt && storageOtpSeconds && storageOtpSeconds !== 0) {
      setSeconds(storageOtpSeconds);
      setStartInterval(true);
      setDisableOtpButton(true);
    }
  }, []);

  useInterval(
    () => {
      setSeconds((prevSeconds) => {
        setStorageOtpSeconds(prevSeconds);
        if (prevSeconds === 0) {
          setStartInterval(false);
          setDisableOtpButton(false);
          return otpWaitTimeInSeconds;
        }
        return prevSeconds - 1;
      });
    },
    delayMs,
    startInterval,
  );

  const [passwordForgotGetToken] = usePasswordForgetMutation();

  const {
    otpInputLength,
    otpString,
    otp,
    setOtp,
    otpRefs,
    disableOtpButton,
    setDisableOtpButton,
    handleChange,
    handleKeyDown,
    handlePaste,
  } = useOTP();

  const [confirmConfirmable, { loading: confirming }] = useConfirmableConfirmMutation();

  const sendOtp = async () => {
    let formKV;
    try {
      formKV = await form.validateFields();
    } catch (e) {
      message.error(channel === 'email' ? t`Please insert email first!` : t`Please insert phone first!`);
      return;
    }

    const identity = channel === 'email' ? formKV.identity : `976${userPhone}`;

    let response;
    try {
      response = await passwordForgotGetToken({
        variables: {
          identify: identity,
          channel: channel === 'email' ? ReceiveTokenChannel.Email : ReceiveTokenChannel.Phone,
        },
      });
      setSentOpt(true);
    } catch (e: any) {
      message.error(e.message);
      return;
    }

    const confirmable = response.data?.passwordForget;
    if (!confirmable) {
      message.warning(t`Confirmation code cannot sent`);
      return;
    }

    setDisableOtpButton(true);
    message.success(t`Confirmation code sent`);

    setConfirmableId(confirmable);
    setStartInterval(true);
    cookies.set('confirmableId', confirmable);
    cookies.set('identity', identity);
    cookies.set('channel', channel);
  };

  const confirmToken = async () => {
    if (otpString === '' || otpString.length !== otpInputLength) {
      message.error(t`Please enter the complete OTP`);
      return;
    }

    if (!confirmableId) {
      message.error(t`Please verify yourself by token first`);
      return;
    }

    let confirmation;
    try {
      confirmation = await confirmConfirmable({ variables: { token: otpString, id: confirmableId } });
    } catch (e: any) {
      message.error(e.message);
      return;
    }

    if (confirmation.data?.confirmableConfirm) {
      setOtp(['', '', '', '', '', '']);
      setSeconds(0);
      setConfirmationId(confirmation.data.confirmableConfirm);
      return;
    }

    message.error(t`Cannot confirm the otp. Please try again.`);
  };

  return (
    <div className="px-10 lg:px-20">
      <h2 className="text-2xl font-bold text-black dark:text-white sm:text-title-xl2">{t`Forgot password`}</h2>
      <p className="mb-9 text-bodydark2">{t`Reset your password here`}</p>
      <Form
        requiredMark={false}
        form={form}
        initialValues={{
          channel: cookieChannel || 'email',
          identity: cookieIdentity || '',
        }}
        layout="vertical"
      >
        <Form.Item name="channel">
          <Radio.Group disabled={disableOtpButton} onChange={handleChannelOnChange} value={channel} size="large">
            <div className="flex flex-col gap-2">
              <Radio value="email">
                <span className="ml-2 flex flex-row items-center gap-2 text-black">
                  <FiMail />
                  {t`Receive code by email`}
                </span>
              </Radio>
              <Radio value="phone">
                <span className="ml-2 flex flex-row items-center gap-2 text-black">
                  <FiPhone />
                  {t`Receive code by phone`}
                </span>
              </Radio>
            </div>
          </Radio.Group>
        </Form.Item>

        {channel === 'email' && (
          <Form.Item name="identity" label={<span className="font-medium text-black">{t`Email`}</span>} rules={[required, email]}>
            <div className="flex gap-2 lg:gap-4">
              <Input
                disabled={disableOtpButton}
                size="large"
                value={userEmail}
                placeholder={t`Enter your email`}
                suffix={<FiMail />}
              />
              <Button disabled={disableOtpButton} onClick={sendOtp} size="large" className="bg-white">
                <span className={disableOtpButton ? 'text-darkgray' : 'text-primary'}>{t`Send code`}</span>
              </Button>
            </div>
          </Form.Item>
        )}
        {channel === 'phone' && (
          <Form.Item name="identity" label={<span className="font-medium text-black">{t`Phone`}</span>} rules={[required]}>
            <div className="flex gap-2 lg:gap-4">
              <InputNumber
                prefix={<span className="italic text-gray-second">+976</span>}
                disabled={disableOtpButton}
                size="large"
                className="w-full"
                placeholder={t`Enter your phone number`}
                value={userPhone}
                onChange={(value) => setUserPhone(value)}
                suffix={<FiPhone />}
                controls={false}
                formatter={(value) => formatNumberWithSeparator(value, 4, ' ')}
              />

              <Button disabled={disableOtpButton} onClick={sendOtp} size="large" className="bg-white">
                <span className={disableOtpButton ? 'text-darkgray' : 'text-primary'}>{t`Send code`}</span>
              </Button>
            </div>
          </Form.Item>
        )}

        <div className="mb-2 flex items-center gap-2">
          <span className="font-medium text-black">{t`Verification code`}</span>
          <span className="rounded-full bg-neutral bg-opacity-15 px-3 py-2 text-xs text-neutral">{seconds}</span>
        </div>
        <Form.Item>
          <div className="flex items-center gap-2 lg:gap-4">
            {otp.map((digit, index) => (
              <Input
                key={index}
                ref={otpRefs[index]}
                className="text-center"
                type="text"
                value={digit}
                maxLength={1}
                onChange={(e) => handleChange(e, index)}
                onKeyDown={(e) => handleKeyDown(e, index)}
                onPaste={handlePaste}
                size="large"
              />
            ))}
          </div>
        </Form.Item>
        <p className="mb-2 text-bodydark2">{t`Enter the ${otpInputLength}-digit verification code that was sent to your email.`}</p>

        <div className="flex flex-col gap-3">
          <Button
            type="primary"
            className="w-full"
            disabled={!confirmableId}
            onClick={confirmToken}
            size="large"
            loading={confirming}
          >
            Үргэлжлүүлэх
          </Button>
          <Link className="flex flex-row items-center gap-2 self-end" href="/auth/login">
            <IoReturnUpBack size={30} />
            Нэвтрэх хуудас хэсэг буцах
          </Link>
        </div>
      </Form>
    </div>
  );
}
