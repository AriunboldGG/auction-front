'use client';

import React from 'react';
import { IoFolderOpenOutline, IoReceiptSharp } from 'react-icons/io5';
import { TbUserEdit, TbWallet } from 'react-icons/tb';
import { t } from '@lingui/core/macro';
import { Tabs, TabsProps } from 'antd';

import SpcLoanTransactionPage from './components/spcLoanTransactionPage';
import SpcPage from './components/spcPage';
import SpcRatePage from './components/spcRatePage';

export default function Spc() {
  const items: TabsProps['items'] = [
    {
      key: '1',
      label: (
        <div className="flex items-center space-x-2 overflow-hidden">
          <TbUserEdit />
          <div className="overflow-ellipsis whitespace-nowrap">{t`SPC transactions`}</div>
        </div>
      ),
      children: <SpcPage />,
    },
    {
      key: '2',
      label: (
        <div className="flex items-center space-x-2 overflow-hidden">
          <TbWallet />
          <div className="overflow-ellipsis whitespace-nowrap">{t`SPC loan transactions`}</div>
        </div>
      ),
      children: <SpcLoanTransactionPage />,
    },
    {
      key: '3',
      disabled: true,
      label: (
        <div className="flex items-center space-x-2 overflow-hidden">
          <IoReceiptSharp />
          <div className="overflow-ellipsis whitespace-nowrap">{t`SPC Withdraw`}</div>
        </div>
      ),
    },
    // {
    //   key: '3',
    //   label: (
    //     <div className="flex items-center space-x-2 overflow-hidden">
    //       <IoFolderOpenOutline />
    //       <div className="overflow-ellipsis whitespace-nowrap">{t`Staking`}</div>
    //     </div>
    //   ),
    // },
    // {
    //   key: '4',
    //   label: (
    //     <div className="flex items-center space-x-2 overflow-hidden">
    //       <IoFolderOpenOutline />
    //       <div className="overflow-ellipsis whitespace-nowrap">{t`Savings`}</div>
    //     </div>
    //   ),
    // },
    {
      key: '4',
      label: (
        <div className="flex items-center space-x-2 overflow-hidden">
          <IoFolderOpenOutline />
          <div className="overflow-ellipsis whitespace-nowrap">{t`SPC Price`}</div>
        </div>
      ),
      children: <SpcRatePage />,
    },
  ];
  return (
    <>
      <Tabs size="large" type="card" defaultActiveKey="1" items={items} />
    </>
  );
}
