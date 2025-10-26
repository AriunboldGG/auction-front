'use client';
import React, { useState } from 'react';
import { FaEye, FaEyeSlash } from 'react-icons/fa6';
import { Checkbox, CheckboxProps, Form, Input, message, notification } from 'antd';

import { LoadingOutlined } from '@ant-design/icons';
import useLocalStorage from '@/utils/hooks/useLocalStorage';
import { loginWithPassword } from '@/utils/providers';
import { required } from '@/utils/rules';
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import cookies from 'js-cookie'
import { extractUserInfo } from '@/utils/oauth2/utils'
import { Role } from '@/gql/graphql'
import { useAuthStore } from '@/store/authStore'

// Helper function to validate redirect URL
function isValidRedirectUrl(url: string | undefined): boolean {
  if (!url) return false;
  const trimmed = url.trim();
  return (
    trimmed.length > 1 &&
    trimmed !== '/' &&
    trimmed !== '//' &&
    trimmed.startsWith('/') &&
    !trimmed.startsWith('//') &&
    !trimmed.includes('/auth/')
  );
}

// Helper function to get default route by role
function getDefaultRouteByRole(role: Role | undefined): string {
  switch (role) {
    case Role.Admin:
      return '/admin';
    case Role.Seller:
      return '/seller';
    case Role.Buyer:
      return '/buyer';
    default:
      return '/';
  }
}

export default function SignInForm() {
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const { login } = useAuthStore();
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);
  const [rememberUsername, setRememberUsername] = useLocalStorage('rememberMe', '');

  const onChange: CheckboxProps['onChange'] = (e) => {
    setRemember(e.target.checked);
  };

  return (
    <Form
      initialValues={ { username: rememberUsername } }
      layout="vertical"
      size="large"
      onFinish={ (values) => {
        setLoading(true);
        const username = /^\d+$/.test(values.username) ? `${ values.username }` : values.username;
        loginWithPassword(username, values.password)
          .then((token) => {
            setLoading(false);
            if (token) {
              const userInfo = extractUserInfo(token.accessToken);

              setRememberUsername(remember ? username : '');
              login().catch();

              // Get and immediately remove redirect cookie
              const redirectUrl = cookies.get('redirect');
              cookies.remove('redirect');

              if (userInfo === undefined) {
                message.error('Хэрэглэгчийн нэвтрэх мэдээлэл авахад алдаа гарлаа');
                return router.push('/');
              }

              // Check if we have a valid redirect URL
              if (isValidRedirectUrl(redirectUrl)) {
                window.location.href = redirectUrl!;
                return;
              }

              // Use default route based on role
              const defaultRoute = getDefaultRouteByRole(userInfo?.role as Role);
              router.push(defaultRoute);
            }
          })
          .catch((error) => {
            setLoading(false);
            console.error('Login error:', error);
            notification.open({ type: 'error', message: error.message });
          });
      } }
    >
      <Form.Item name="username" rules={ [required] }>
        <Input className="bg-white" placeholder="Имэйл эсвэл утасны дугаар"/>
      </Form.Item>
      <Form.Item name="password" rules={ [required] }>
        <Input
          className="bg-white"
          type={ showPassword ? 'text' : 'password' }
          placeholder="Нууц үг"
          size="large"
          suffix={
            <span onClick={ () => setShowPassword(!showPassword) }>
              { showPassword ? <FaEyeSlash className="text-xl text-bodydark"/> :
                <FaEye className="text-xl text-bodydark"/> }
            </span>
          }
        />
      </Form.Item>
      <div className="mb-10 flex items-center justify-between justify-items-center">
        <Checkbox checked={ remember } onChange={ onChange }>
          <span className="text-xs text-black">Нэвтрэх нэр сануулах</span>
        </Checkbox>
        <Link href="/buyer/auth/password-forget" className="block text-right text-black">
          Нууц үг мартсан?
        </Link>
      </div>
      <div className="mb-5">
        <button
          type="submit"
          disabled={ loading }
          className="focus:ring-blue-300 w-full cursor-pointer rounded-lg border border-primary bg-primary  p-4 font-medium text-white transition hover:bg-opacity-90 focus:ring-4"
        >
          { loading && <LoadingOutlined className="mr-3 inline h-4 w-4 animate-spin text-black"/> }
          Нэвтрэх
        </button>
      </div>
      <div className="mb-10 flex items-center justify-end justify-items-center">
        <Link href="/buyer/auth/register" className="block text-right text-blue-700">
          эсвэл Бүртгүүлэх
        </Link>
      </div>
    </Form>
  );
}
