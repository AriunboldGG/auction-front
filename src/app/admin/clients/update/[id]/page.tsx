'use client';
import React from 'react';
import { useParams } from 'next/navigation';

import Loading from '@/app/[locale]/merchant-web/loading';
import { useGetUserQuery } from '@/gql/query/user/getUser.generated';

import UserForm from '../../components/form';
export default function UpdateUser() {
  const router = useParams();
  const { data, loading } = useGetUserQuery({
    variables: { id: router.id?.toString()! },
    fetchPolicy: 'network-only',
    skip: !router.id,
  });
  return (
    <>
      {loading && (
        <div>
          <Loading />
        </div>
      ) ? (
        <div>
          <Loading />
        </div>
      ) : (
        <UserForm user={data} />
      )}
    </>
  );
}
