'use client';
import React from 'react';
import { t } from '@lingui/core/macro';
import { Button, Skeleton } from 'antd';

import MerchantUserForm from '@/components/data/merchantUserWithStoreForm';
import UserList from '@/components/data/userList';
import { useParams, useRouter } from '@/components/navigation';
import PageHeader from '@/components/template/common/PageHeader';
import Panel from '@/components/template/common/Panel';
import { useGetStoreByIdQuery } from '@/gql/query/store/storeById.generated';

import Stats from './stats';
import MerchantInfo from './storeInfo';

export default function MerchantDetail() {
  const router = useRouter();
  const params = useParams<{ id: string }>();
  const [openInviteUserModal, setOpenInviteUserModal] = React.useState(false);
  const { data, loading } = useGetStoreByIdQuery({ variables: { id: params.id }, skip: !params.id });
  if (loading) return <Skeleton active />;

  if (data?.store?.__typename !== 'Store') return <h1>Store detail cannot fetched</h1>;

  return (
    <div>
      <PageHeader
        hasBackBtn
        title={t`Store detail`}
        rightSection={
          <Button type="primary" onClick={() => router.push(`/backoffice/stores/update/${params.id}`)}>
            {t`Edit store`}
          </Button>
        }
      />
      <div className="flex flex-col gap-5">
        <Stats store={data.store} />
        <div className="flex flex-row flex-wrap gap-5">
          <div className="flex-1">
            <MerchantInfo data={data.store} />
          </div>
          <div className="flex-1">
            <Panel
              title="Users"
              hasHeader
              hasBodyPadding={false}
              headerRight={
                <div className="flex flex-row gap-1">
                  <Button size="small" onClick={() => setOpenInviteUserModal(true)}>
                    {t`Invite user`}
                  </Button>
                </div>
              }
            >
              <UserList storeId={data.store.id} />
            </Panel>
          </div>
        </div>
      </div>
      {openInviteUserModal && (
        <MerchantUserForm merchantId={params.id?.toString()!} close={() => setOpenInviteUserModal(false)} />
      )}
    </div>
  );
}
