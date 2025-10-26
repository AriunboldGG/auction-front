import React from 'react';
import { IoEllipsisVertical, IoStorefrontOutline } from 'react-icons/io5';
import { Button, Dropdown, message, Popconfirm, Tag } from 'antd';

import Link from '@/components/link';

// eslint-disable-next-line  @typescript-eslint/no-explicit-any
export default function StoreListItem({ store, isCurrent }: { store: any; isCurrent: boolean }) {
  return (
    <div
      className={`flex cursor-pointer flex-row items-start gap-2 border-b border-b-stroke p-4 hover:bg-[#f9f9f9] ${
        isCurrent ? 'bg-[#f9f9f9]' : 'bg-white'
      }`}
    >
      <IoStorefrontOutline className="mt-1 h-5 w-5" />
      <div className="flex flex-1 flex-col">
        <h3>{store.name}</h3>
        <p className="text-xs">{store.address}</p>
        <p className="text-xs">{store.timetable}</p>
      </div>
      <div className="flex-shrink-0 flex-row items-center justify-center gap-1">
        <Tag color={store.isActive ? 'green' : 'red'} className="w-fit text-center">
          {store.isActive ? 'Active' : 'Inactive'}
        </Tag>
        <Dropdown
          menu={{
            items: [
              {
                label: <Link href={`/stores/update/${store.id}`}>Edit</Link>,
                key: 0,
              },
              {
                label: (
                  <Popconfirm
                    title="Are you sure to delete this line?"
                    onConfirm={() => message.success(`Deactivated store. Name:"${store.name}"!`)}
                    okType="danger"
                    okText="Remove"
                  >
                    <span className="text-danger">Delete</span>
                  </Popconfirm>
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
  );
}
