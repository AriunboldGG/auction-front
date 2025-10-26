import React from 'react';
import Image from 'next/image';

import SignInForm from './form';

export default function SignIn() {
  return (
    <div className="mt-10 flex flex-col items-center">
      <div className="align-center mb-5.5">
        <Image src="/logo.png" alt="Logo" width={ 150 } height={ 110 } unoptimized/>
      </div>
      <h2 className="mb-4 mt-10 text-3xl font-bold text-dark sm:text-title-xl2">Борлуулагч нэвтрэх</h2>
      <div className="w-full items-center px-8 sm:px-10 md:px-15 lg:px-20 xl:px-36.5">
        <SignInForm/>
      </div>
    </div>
  );
}
