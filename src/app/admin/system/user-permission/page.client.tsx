'use client';

import React from 'react';
import { message } from 'antd';

import { useAssetCreateMutation } from '@/gql/mutation/user/assetCreat.generated';
import { useAssetUpdateMutation } from '@/gql/mutation/user/assetUpdate.generated';
import { GetRegionsQuery } from '@/gql/query/region/regions.generated';
import { SearchUserForPermissionQuery } from '@/gql/query/user/searchUserForPermission.generated';

import Permission from './components/permission';
import RegionList from './components/regionList';
import UserList from './components/userList';

export default function LoanProducts() {
  const [currentUser, setCurrentUser] = React.useState<SearchUserForPermissionQuery['users']['nodes'][0]>();
  const [currentRegion, setCurrentRegion] = React.useState<GetRegionsQuery['regions']['nodes'][0]>();
  const [create, { loading: creating }] = useAssetCreateMutation();
  const [update, { loading: updating }] = useAssetUpdateMutation();

  const saveRoles = (id: string | undefined, roleId: string) => {
    if (currentRegion?.id && currentUser?.id) {
      if (id) {
        update({ variables: { input: { id: id, roleId: roleId } } }).then(() => {
          message.success('Successfully updated');
          window.location.reload();
        });
      } else {
        create({ variables: { input: { assetId: currentRegion?.id, roleId: roleId, userId: currentUser?.id } } }).then(() => {
          message.success('Successfully created');
          window.location.reload();
        });
      }
    }
  };

  return (
    <div className="flex flex-col gap-5 md:flex-row">
      <div className="w-full md:w-[400px]">
        <UserList currentUserId={currentUser?.id} onClickUser={setCurrentUser} />
      </div>
      {currentUser && (
        <div className="w-full md:w-[300px]">
          <RegionList currentRegionId={currentRegion?.id} onClickRegion={setCurrentRegion} />
        </div>
      )}
      {currentRegion && (
        <div className="w-full md:w-[600px]">
          <Permission
            currentUser={currentUser!}
            assetId={currentRegion.id}
            saveRolesAction={saveRoles}
            submiting={creating || updating}
          />
        </div>
      )}
    </div>
  );
}
