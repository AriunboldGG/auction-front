'use client';
import { useState } from 'react';
import { FaRegEye, FaRegEyeSlash } from 'react-icons/fa6';
i
import { Button, Form, Input, notification } from 'antd';

import { usePasswordChangeMutation } from '@/gql/mutation/user/passwordChange.generated';
import { usePasswordValidator } from '@/utils/hooks';
import { required } from '@/utils/rules';

export default function PasswordForm() {
  const [form] = Form.useForm();
  const [change, { loading: changing }] = usePasswordChangeMutation();

  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const { isValidNumber, isValidLength, isOneLower, isOneUpper, isOneChar, passValidations, onPasswordInputChange } =
    usePasswordValidator();

  return (
    <div className="xsm:px-5 sm:px-10 md:px-30">
      <h3 className="mb-10 text-center text-xl uppercase">{t`Change password`}</h3>

      <Form
        size="large"
        form={form}
        onFinish={async (variables) => {
          await form.validateFields();

          try {
            const response = await change({ variables });
            if (response.data?.passwordChange?.id) {
              notification.open({ message: t`Password successfully changed`, type: 'success', duration: 5 });
              form.resetFields();
            }
            // @ts-ignore
          } catch (e: Error) {
            notification.open({ message: e.message, type: 'error', duration: 5 });
          }
        }}
        layout="vertical"
      >
        <Form.Item name="currentPassword" rules={[required]}>
          <div>
            <div className="mb-3 flex items-center justify-between">
              <span className="pb-2 font-medium text-black">{t`Current password`}</span>
              <div className="cursor-pointer" onClick={() => setShowCurrent(!showCurrent)}>
                {showCurrent ? (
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
            <Input autoComplete="off" type={showCurrent ? 'text' : 'password'} size="large" placeholder={t`Current password`} />
          </div>
        </Form.Item>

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

        <Button loading={changing} onClick={() => form.submit()} type="primary" className="my-3 w-full">
          {t`Save`}
        </Button>
      </Form>
    </div>
  );
}
