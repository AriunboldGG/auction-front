import React from 'react';
import Image from 'next/image';

import { LoginClient } from '@/app/seller/auth/LoginClient';

export interface RootLayoutProps {
  children: React.ReactNode;
}

export default function LoginLayout({ children }: RootLayoutProps) {
  return (
    <div className="flex min-h-screen w-full flex-col items-stretch sm:flex-row">
      <div className="relative hidden h-64 w-full sm:block sm:h-auto sm:w-[55%] md:block">
        <Image src="/background.jpg" alt="Logo" layout="fill" objectFit="cover"/>
      </div>
      <div className="h-auto w-full sm:w-[45%] sm:self-center">{ children }</div>
      <LoginClient/>
    </div>
  );
}
