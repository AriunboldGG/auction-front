'use client';

import { useEffect } from 'react';
import cookies from 'js-cookie';

import { userTokenField } from '@/config/constants';
import { useRouter } from 'next/navigation'

export function LoginClient() {
  const router = useRouter();
  const userToken = cookies.get(userTokenField);

  useEffect(() => {
    if (userToken) router.push('/');
  }, [router, userToken]);

  return null;
}
