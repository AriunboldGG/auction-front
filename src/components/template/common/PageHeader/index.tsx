'use client';
import React from 'react';
import { IoChevronBack } from 'react-icons/io5';
import { Button } from 'antd';

import { useRouter } from '@/components/navigation';

type PageHeaderProps = {
  title?: React.ReactNode;
  rightSection?: React.ReactNode;
  hasBackBtn?: boolean;
};

export default function PageHeader({ title, rightSection, hasBackBtn = false }: PageHeaderProps) {
  const router = useRouter();
  return (
    <div className="mb-5 flex items-center justify-between">
      <div className="flex flex-row items-center gap-5">
        {hasBackBtn && (
          <Button onClick={() => router.back()}>
            <IoChevronBack />
          </Button>
        )}
        <h1 className="text-xl font-medium text-black dark:text-white">{title}</h1>
      </div>
      <div>{rightSection}</div>
    </div>
  );
}
