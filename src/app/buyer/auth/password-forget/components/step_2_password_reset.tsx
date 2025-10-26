'use client';
import React, { useState } from 'react';
import { FaRegEye, FaRegEyeSlash } from 'react-icons/fa6';
import { Button, Form, Input, message } from 'antd';
import cookies from 'js-cookie';

import { usePasswordResetMutation } from '@/gql/mutation/user/passwordReset.generated';
import { usePasswordValidator } from '@/utils/hooks';
import { required } from '@/utils/rules';

export default function Step2_PasswordReset({ confirmationId }: { confirmationId: string }) {
  const [form] = Form.useForm();
  const router = useRouter();

  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [reset, { loading: resetting }] = usePasswordResetMutation();

  const { isValidNumber, isValidLength, isOneLower, isOneUpper, isOneChar, passValidations, onPasswordInputChange } =
    usePasswordValidator();

  return (
    <div className="px-10 lg:px-20">
      <h2 className="text-2xl font-bold text-black dark:text-white sm:text-title-xl2">{t`Reset password`}</h2>
      <p className="mb-9 text-bodydark2">{t`Set new password here`}</p>

      <Form
        size="large"
        form={form}
        onFinish={async (variables) => {
          await form.validateFields();

          try {
            const response = await reset({
              variables: {
                confirmationId: confirmationId,
                confirmPassword: variables.confirmPassword,
                newPassword: variables.newPassword,
              },
            });

            if (response.data?.passwordReset) {
              message.success(t`Password successfully changed`);
              cookies.remove('confirmableId');
              cookies.remove('channel');
              cookies.remove('identity');
              router.push('/auth/login');
            }
            // @ts-ignore
          } catch (e: Error) {
            message.error(e.message);
          }
        }}
        layout="vertical"
      >
        <Form.Item
          name="newPassword"
          rules={[
            required,
            () => ({
              validator(_, value) {
                if (!value || (isValidLength && isOneUpper && isOneLower && isValidNumber && isOneChar)) {
                  return Promise.resolve();
                }
                return Promise.reject(new Error(t`Password must be fulfilled the requirements`));
              },
            }),
          ]}
        >
          <div>
            <div className="mb-3 flex items-center justify-between">
              <span className="font-medium text-black">{t`New password`}</span>
              <div className="cursor-pointer" onClick={() => setShowNew(!showNew)}>
                {showNew ? (
                  <span className="flex items-center gap-2 text-black">
                    <FaRegEyeSlash style={{ width: 20, height: 20 }} />
                    Hide
                  </span>
                ) : (
                  <span className="flex items-center gap-2 text-black">
                    <FaRegEye style={{ width: 20, height: 20 }} />
                    Show
                  </span>
                )}
              </div>
            </div>
            <Input
              autoComplete="off"
              onChange={onPasswordInputChange}
              type={showNew ? 'text' : 'password'}
              size="large"
              placeholder={t`New password`}
            />
          </div>
        </Form.Item>

        <div className="-mt-3 mb-3 text-left font-light">
          <h1 className="mb-2 text-gray-second">{t`Password must:`}</h1>
          <ul className="ml-5 list-disc">
            {passValidations.map((passV, index) => (
              <li key={index} className={`mb-1 ${passV.isValid ? 'text-success' : ''}`}>
                {passV.label}
              </li>
            ))}
          </ul>
        </div>

        <Form.Item
          name="confirmPassword"
          rules={[
            required,
            ({ getFieldValue }) => ({
              validator(_, value) {
                if (!value || getFieldValue('newPassword') === value) {
                  return Promise.resolve();
                }
                return Promise.reject(new Error(t`The two passwords that you entered do not match!`));
              },
            }),
          ]}
        >
          <div>
            <div className="mb-3 flex items-center justify-between">
              <span className="font-medium text-black">{t`Repeat new password`}</span>
              <div className="cursor-pointer" onClick={() => setShowConfirm(!showConfirm)}>
                {showConfirm ? (
                  <span className="flex items-center gap-2 text-black">
                    <FaRegEyeSlash style={{ width: 20, height: 20 }} />
                    Hide
                  </span>
                ) : (
                  <span className="flex items-center gap-2 text-black">
                    <FaRegEye style={{ width: 20, height: 20 }} />
                    Show
                  </span>
                )}
              </div>
            </div>
            <Input
              autoComplete="off"
              type={showConfirm ? 'text' : 'password'}
              size="large"
              placeholder={t`Repeat new password`}
            />
          </div>
        </Form.Item>

        <Button loading={resetting} onClick={() => form.submit()} type="primary" className="my-3 w-full">
          {t`Submit new password`}
        </Button>
      </Form>
    </div>
  );
}
