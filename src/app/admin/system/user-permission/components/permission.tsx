'use client';
import React, { useState } from 'react';
import { FaCheck } from 'react-icons/fa6';
import { t } from '@lingui/core/macro';
import { Button, List, Skeleton } from 'antd';

import Panel from '@/components/template/common/Panel';
import { useGetAssetByUserIdAndObjectQuery } from '@/gql/query/user/getAssetByUserIdAndObject.generated';
import { SearchUserForPermissionQuery } from '@/gql/query/user/searchUserForPermission.generated';
import { useGetUserRolesQuery } from '@/gql/query/userRole/userRoles.generated';

type Props = {
  currentUser: SearchUserForPermissionQuery['users']['nodes'][0];
  assetId: string;
  saveRolesAction: (id: string | undefined, roleId: string) => void;
  submiting: boolean;
};

export default function Permission({ currentUser, assetId, saveRolesAction, submiting }: Props) {
  const { data, loading } = useGetAssetByUserIdAndObjectQuery({
    variables: { assetId: assetId, userId: currentUser.id },
  });
  const { data: userRolesData, loading: fetchingRoles } = useGetUserRolesQuery({
    fetchPolicy: 'network-only',
    variables: { filter: { regionId: { eq: assetId } } },
  });
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [roleId, setRoleId] = useState(currentUser.userRoleId);

  if (loading) return <Skeleton active />;

  return (
    <div className="flex-1 flex-grow">
      <Panel hasHeader title={t`User roles`}>
        <div className="min-h-[400px]">
          <div className="w-full">
            <List
              loading={fetchingRoles}
              itemLayout="horizontal"
              dataSource={userRolesData?.userRoles.nodes}
              renderItem={(item, index) => (
                <List.Item
                  className="cursor-pointer"
                  key={index}
                  extra={item.id === roleId ? <FaCheck /> : <></>}
                  onClick={() => setRoleId(item.id)}
                >
                  <List.Item.Meta
                    className="px-4"
                    title={
                      <div className="flex items-center">
                        <span className="mr-2">{index + 1}.</span> {/* Display the index (1-based) */}
                        {item.name}
                      </div>
                    }
                  />
                </List.Item>
              )}
            />

            <div className="text-right">
              <Button
                loading={submiting}
                type="primary"
                className="w-[200px]"
                onClick={() => saveRolesAction(data?.assetByUserIdObject?.id, roleId as string)}
              >
                {t`Save`}
              </Button>
            </div>
          </div>
        </div>
      </Panel>
    </div>
  );
}
