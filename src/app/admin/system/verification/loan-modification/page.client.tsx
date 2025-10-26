'use client';

import React from 'react';
import { MdPublishedWithChanges } from 'react-icons/md';
import { VscGitPullRequestGoToChanges } from 'react-icons/vsc';
import { t } from '@lingui/core/macro';
import { Tabs, TabsProps } from 'antd';

import LoanChangeRequestsPage from '@/app/[locale]/backoffice/system/verification/loan-modification/loan-change-requests-page';
import LoanModificationsPage from '@/app/[locale]/backoffice/system/verification/loan-modification/loan-modifications-page';

export default function LoanChangesPage() {
  const items: TabsProps['items'] = [
    {
      key: '1',
      label: (
        <div className="flex items-center space-x-2 overflow-hidden">
          <VscGitPullRequestGoToChanges size={20} />
          <div className="overflow-ellipsis whitespace-nowrap">{t`Loan modification requests`}</div>
        </div>
      ),
      children: <LoanChangeRequestsPage />,
    },
    {
      key: '2',
      label: (
        <div className="flex items-center space-x-2 overflow-hidden">
          <MdPublishedWithChanges size={20} />
          <div className="overflow-ellipsis whitespace-nowrap">{t`Confirmed loan changes`}</div>
        </div>
      ),
      children: <LoanModificationsPage />,
    },
  ];
  return (
    <>
      <Tabs size="large" type="card" defaultActiveKey="1" items={items} />
    </>
  );
}
