import React from 'react';
import Avatar from 'react-avatar';
import { IoEllipsisVertical } from 'react-icons/io5';
import { Button, Dropdown, message, Tag } from 'antd';

import Link from '@/components/link';
import { InnerLoader } from '@/components/template/common/Loader';
import { useMerchantUserRemoveMutation } from '@/gql/mutation/merchant/merchantUser/merchantUserRemove.generated';
import { useGetMerchantUsersByStoreIdQuery } from '@/gql/query/merchant/GetMerchantUsers.generated';

export default function UserList({ storeId }: { storeId: string }) {
  const { data, loading, refetch } = useGetMerchantUsersByStoreIdQuery({ variables: { id: storeId } });
  const [remove, { loading: removing }] = useMerchantUserRemoveMutation();
  if (loading) return <InnerLoader />;

  const store = data?.store?.__typename === 'Store' ? data.store : null;

  return (
    <div className="flex flex-col">
      {store?.merchantUsers?.nodes.map((user) => (
        <div
          key={user.id}
          className="flex cursor-pointer flex-row items-center gap-2 border-b border-b-stroke p-4 hover:bg-[#f9f9f9]"
        >
          <Avatar
            color="#818386"
            name={`${user?.user?.firstName} ${user?.user?.lastName}`}
            size="40"
            round
            textSizeRatio={3}
            maxInitials={2}
          />
          <div className="flex flex-1 flex-col gap-2">
            <h3>
              {user?.user?.firstName}
              <Tag className="ml-2">{user.role}</Tag>
            </h3>
            <p className="text-xs">{user?.user?.email}</p>
          </div>
          <Tag color={user?.status === 'active' ? 'green' : 'red'} className="m-0 w-fit text-center">
            {user?.status}
          </Tag>
          <div className="flex-shrink-0 flex-row items-center justify-center gap-1">
            <Dropdown
              menu={{
                items: [
                  {
                    label: <Link href="/user/edit">Change role</Link>,
                    key: 0,
                  },
                  {
                    label: (
                      <span
                        className="text-danger"
                        onClick={() =>
                          remove({ variables: { id: user.id } }).then(() => {
                            message.success('User successfully removed');
                            refetch();
                          })
                        }
                      >
                        {removing ? 'Loading...' : 'Remove'}
                      </span>
                    ),
                    key: 1,
                  },
                ],
              }}
              trigger={['click']}
              placement="bottomRight"
            >
              <Button type="text">
                <IoEllipsisVertical />
              </Button>
            </Dropdown>
          </div>
        </div>
      ))}
    </div>
  );
}
