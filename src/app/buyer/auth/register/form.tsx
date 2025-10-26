'use client';
import React, { useState } from 'react';
import { FaEye, FaEyeSlash } from 'react-icons/fa6';
import { Button, Form, Input, message } from 'antd';

import { LoadingOutlined } from '@ant-design/icons';
import { loginWithPassword, useAuth } from '@/utils/providers';
import { required } from '@/utils/rules';
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import cookies from 'js-cookie'

export default function SignUpForm() {
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const { login } = useAuth();
  const [showPassword, setShowPassword] = useState(false);

  return (
    <Form
      layout="vertical"
      size="large"
      onFinish={ (values) => {
        setLoading(true);
        const username = /^\d+$/.test(values.username) ? `${ values.username }`:values.username;

        loginWithPassword(username, values.password)
          .then((token) => {
            setLoading(false);
            if (token) {
              login().catch();
              const redirectUrl = cookies.get('redirect');
              if (!redirectUrl) return router.replace('/');
              window.location.href = redirectUrl;
              cookies.remove('redirect');
            }
          })
          .catch((error) => {
            setLoading(false);
            // console.log('login error', error);
            message.error(error.message);
          });
      } }
    >
      <Form.Item name="username" rules={ [required] }>
        <Input className="bg-white" placeholder="Имэйл эсвэл утасны дугаар"/>
      </Form.Item>
      <Form.Item name="password" rules={ [required] }>
        <Input
          className="bg-white"
          type={ showPassword ? 'text':'password' }
          placeholder="Нууц үг"
          size="large"
          suffix={
            <span onClick={ () => setShowPassword(!showPassword) }>
              { showPassword ? <FaEyeSlash className="text-xl text-bodydark"/>:
                <FaEye className="text-xl text-bodydark"/> }
            </span>
          }
        />
      </Form.Item>
      <div className="mb-5">
        <Button
          htmlType="submit"
          disabled={ loading }
          className="w-full cursor-pointer rounded-lg border bg-blue-400 text-white p-4 font-medium  transition hover:bg-opacity-90 focus:ring-4"
        >
          { loading && <LoadingOutlined className="mr-3 inline h-4 w-4 animate-spin text-black"/> }
          Бүртгүүлэх
        </Button>
      </div>
      <div className="mb-10 flex items-center justify-end justify-items-center">
        <Link href="/auth/login" className="block text-right text-blue-700">
          эсвэл Нэвтрэх
        </Link>
      </div>
    </Form>
  );
}
