'use client';
import React, { useState } from 'react';
import { FaAngleRight, FaPhone, FaRegEnvelope } from 'react-icons/fa6';
i
import { Divider } from 'antd';

import Panel from '@/components/template/common/Panel';
import EmailForm from '@/components/userProfileEdit/components/forms/emailForm';
import { useGetUserProfileQuery } from '@/gql/query/user/getUserProfile.generated';

import PhoneForm from './components/forms/phoneForm';

type Props = {
  id: string;
};

export default function UserProfileEdit({ id }: Props) {
  const { data, loading: fetching } = useGetUserProfileQuery({ variables: { id } });
  const user = data?.user?.__typename === 'User' ? data.user : null;
  const [selectedForm, setSelectedForm] = useState('phoneForm');

  const renderForm = () => {
    if (!data?.user) return null;

    switch (selectedForm) {
      case 'phoneForm':
        return <PhoneForm id={user!.id} extension={user!.region.phoneCode} />;
      case 'emailForm':
        return <EmailForm id={user!.id} />;
      default:
        return null;
    }
  };

  if (fetching) return <h1>loading...</h1>;
  return (
    <>
      <div className="grid grid-cols-3 items-start gap-10">
        <Panel className="col-span-3 rounded-xl bg-white px-4 py-3 md:col-span-1">
          <div className="mt-4 text-center">
            <h2 className="text-lg font-medium text-black">{user?.fullName}</h2>
            <p className="text-sm">+{user?.phone}</p>
            <p className="text-sm">{user?.email}</p>
          </div>
          <Divider />
          <h3 className="mb-4 font-light">{t`Account`}</h3>
          <div
            onClick={() => setSelectedForm('phoneForm')}
            className={`mb-6 flex cursor-pointer items-center justify-between ${selectedForm === 'phoneForm' ? 'text-black' : ''}`}
          >
            <p className="flex items-center">
              <FaPhone className="mr-2 h-5 w-5 rounded-full border p-1" />
              {t`Change phone number`}
            </p>
            <FaAngleRight />
          </div>
          <div
            onClick={() => setSelectedForm('emailForm')}
            className={`mb-6 flex cursor-pointer items-center justify-between ${selectedForm === 'emailForm' ? 'text-black' : ''}`}
          >
            <p className="flex items-center">
              <FaRegEnvelope className="mr-2 w-5" />
              {t`Change email address`}
            </p>
            <FaAngleRight />
          </div>
        </Panel>

        <Panel className="col-span-3 rounded-xl bg-white pt-4 md:col-span-2">{renderForm()}</Panel>
      </div>
    </>
  );
}
