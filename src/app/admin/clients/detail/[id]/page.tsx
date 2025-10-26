'use client';
import React from 'react';
import { FaMoneyBill } from 'react-icons/fa6';
import { IoAlbumsOutline, IoFolderOpenOutline, IoReceiptSharp, IoSettingsOutline, IoWallet } from 'react-icons/io5';
import { TbUserEdit } from 'react-icons/tb';
import Icon from '@ant-design/icons/es/components/Icon';
import { t } from '@lingui/core/macro';
import { Button, Skeleton, Tabs } from 'antd';
import { useParams } from 'next/navigation';

import UserFiatWallet from '@/app/[locale]/backoffice/clients/detail/[id]/fiatWallet';
import UserProfile from '@/app/[locale]/backoffice/clients/detail/[id]/userProfile';
import { useRouter } from '@/components/navigation';
import PageHeader from '@/components/template/common/PageHeader';
import { useGetUserQuery } from '@/gql/query/user/getUser.generated';
import { formatGidToInt } from '@/utils/helper';

import UserAuditLogs from './userAuditLogs';
import UserBankAccounts from './userBankAccounts';
import UserCreditTransaction from './userCreditScoreTransaction';
import UserDoc from './userDoc';
import UserInfo from './userInfo';
import UserLoans from './userLoans';
import UserSalary from './userSalary';
import UserSpcTransactions from './userSpcTransactions';

export default function UserDetails() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const { data, loading } = useGetUserQuery({
    variables: { id: params.id, dan: true, creditTransaction: true, audits: true },
    skip: !params.id,
  });
  if (loading) return <Skeleton active />;
  if (data?.user?.__typename !== 'User') return null;
  const user = data.user;

  return (
    <div className="gap-2 rounded-lg bg-white p-4">
      <PageHeader
        hasBackBtn
        title={
          <>
            {user.loyaltyCategory?.name} - {formatGidToInt(user.id ?? '')} - {user.fullName}
          </>
        }
        rightSection={
          <Button
            type="primary"
            icon={<IoSettingsOutline />}
            onClick={() => router.push(`/backoffice/clients/update/${params.id}`)}
          >
            {t`Edit user`}
          </Button>
        }
      />
      <Tabs
        size="large"
        type="card"
        items={[
          { key: '1', icon: <Icon component={TbUserEdit} />, label: t`User info`, children: <UserInfo data={user} /> },
          { key: '2', icon: <Icon component={IoReceiptSharp} />, label: t`Loans`, children: <UserLoans data={user} /> },
          { key: '3', icon: <Icon component={IoFolderOpenOutline} />, label: t`Documents`, children: <UserDoc data={user} /> },
          { key: '4', icon: <Icon component={IoWallet} />, label: t`Bank accounts`, children: <UserBankAccounts data={user} /> },
          { key: '5', icon: <Icon component={FaMoneyBill} />, label: t`DAN`, children: <UserSalary data={user} /> },
          {
            key: '6',
            icon: <Icon component={IoWallet} />,
            label: t`Credit score transactions history`,
            children: <UserCreditTransaction data={user} />,
          },
          {
            key: '7',
            icon: <Icon component={IoAlbumsOutline} />,
            label: t`User audit logs`,
            children: <UserAuditLogs data={user} />,
          },
          {
            key: '8',
            icon: <Icon component={IoAlbumsOutline} />,
            label: t`SPC transactions`,
            children: user.spcWallet?.id && <UserSpcTransactions walletId={user.spcWallet?.id} />,
          },
          { key: '9', icon: <Icon component={IoAlbumsOutline} />, label: t`Profile`, children: <UserProfile id={user.id} /> },
          {
            key: '10',
            icon: <Icon component={IoAlbumsOutline} />,
            label: t`Fiat wallet`,
            children: <UserFiatWallet id={user.id} />,
          },
        ]}
      />
    </div>
  );
}
