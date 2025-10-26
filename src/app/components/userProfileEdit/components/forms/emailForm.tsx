'use client';
import React from 'react';
i
import { Button, Input, notification } from 'antd';

import { useConfirmableConfirmMutation } from '@/gql/mutation/confirmation/confirm.generated';
import { useEmailRegisterMutation } from '@/gql/mutation/user/registerEmail.generated';
import { useOTP } from '@/utils/hooks/otp/useOTP';

type Props = {
  id: string;
};

let confirmabelId = '';
let email = '';

export default function EmailForm({ id }: Props) {
  const [register, { loading: registering }] = useEmailRegisterMutation();
  const [confirm, { loading: confirming }] = useConfirmableConfirmMutation();

  const { otp, otpString, otpRefs, disableOtpButton, handleChange, handleKeyDown, handlePaste } = useOTP();

  return (
    <div className="xsm:px-5 sm:px-10 md:px-30 xl:px-40">
      <div className="mb-3 text-center">
        <h3 className="pb-2 text-lg uppercase">{t`Change phone`}</h3>
      </div>

      <div className="mb-4 flex gap-2 lg:gap-4">
        <Input
          size="large"
          type="email"
          tabIndex={1}
          onChange={(e) => (email = e.target.value)}
          placeholder={t`Enter your email address`}
        />
        <Button
          loading={registering}
          disabled={disableOtpButton}
          onClick={async () => {
            const res = await register({ variables: { input: { email: email, id } } });
            confirmabelId = res.data?.emailRegister as string;
            notification.success({ message: t`Verification code sent` });
          }}
          size="large"
          className="bg-white"
        >
          <span className={disableOtpButton ? 'text-darkgray' : 'text-primary'}>{t`Send code`}</span>
        </Button>
      </div>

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
      <Button
        className="my-4 w-full"
        type="primary"
        size="large"
        loading={confirming}
        onClick={() => {
          confirm({ variables: { id: confirmabelId, token: otpString } }).then(() => {
            notification.success({ message: t`Successfully confirmed` });
          });
        }}
      >
        {t`Save`}
      </Button>
    </div>
  );
}
