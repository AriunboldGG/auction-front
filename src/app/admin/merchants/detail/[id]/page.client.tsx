'use client';
import React from 'react';
import { CiBank } from 'react-icons/ci';
import { PiUsersThreeLight } from 'react-icons/pi';
import { TbUserEdit } from 'react-icons/tb';
import { t } from '@lingui/core/macro';
import { Badge, Button, Skeleton, Tabs } from 'antd';

import { useParams, useRouter } from '@/components/navigation';
import PageHeader from '@/components/template/common/PageHeader';
import { useGetMerchantDetailWithStoreUsersQuery } from '@/gql/query/merchant/merchantDetail.generated';

import BankAccounts from './bankAccounts';
import MerchantInfo from './merchantInfo';
import Stores from './stores';
import Users from './users';
// import Stats from './stats';

export default function MerchantDetail() {
  const router = useRouter();
  const params = useParams<{ id: string }>();
  const { data, loading } = useGetMerchantDetailWithStoreUsersQuery({ variables: { id: params.id }, skip: !params.id });

  const md = data?.merchant?.__typename === 'Merchant' ? data?.merchant : undefined;

  if (loading || !md) return <Skeleton active />;

  return (
    <div>
      <PageHeader
        hasBackBtn
        title={t`Merchant detail`}
        rightSection={
          <Button
            type="primary"
            onClick={() => router.push(`/backoffice/merchants/update/${params.id}`)}
          >{t`Edit merchant`}</Button>
        }
      />
      {/* <Stats data={data.merchant} /> */}
      <Tabs
        size="large"
        defaultActiveKey="1"
        items={[
          {
            key: '1',
            label: (
              <div className="flex items-center space-x-2 overflow-hidden">
                <TbUserEdit />
                <div className="overflow-ellipsis whitespace-nowrap">{t`Merchant info`}</div>
              </div>
            ),
            children: <MerchantInfo data={data!.merchant} />,
          },
          {
            key: '2',
            label: (
              <span>
                {t`Stores`}
                <Badge
                  count={md.storesCount ? md.storesCount : t`No stores`}
                  status="processing"
                  offset={[10, -20]}
                  style={{ backgroundColor: 'red' }}
                />
              </span>
            ),
            children: <Stores merchantId={md?.id} />,
          },
          {
            key: '3',
            label: (
              <div className="flex items-center space-x-2 overflow-hidden">
                <PiUsersThreeLight />
                <div className="overflow-ellipsis whitespace-nowrap">{t`Merchant users`}</div>
              </div>
            ),
            children: <Users merchantId={md?.id} />,
          },
          {
            key: '4',
            label: (
              <div className="flex items-center space-x-2 overflow-hidden">
                <CiBank />
                <div className="overflow-ellipsis whitespace-nowrap">{t`Bank accounts`}</div>
              </div>
            ),
            children: <BankAccounts merchantId={md?.id} />,
          },
        ]}
      />
    </div>
  );
}
