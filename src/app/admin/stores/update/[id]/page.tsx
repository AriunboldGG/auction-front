'use client';
import React from 'react';

import { useParams } from '@/components/navigation';
import { useGetStoreByIdQuery } from '@/gql/query/store/storeById.generated';

import StoreForm from '../../form';

export default function UpdateMerchant() {
  const params = useParams();
  const { data, loading } = useGetStoreByIdQuery({
    variables: { id: params.id?.toString()! },
    fetchPolicy: 'network-only',
    skip: !params.id,
  });
  return (
    <>
      {loading && <div>Loading...</div>}
      {data?.store && <StoreForm store={data.store} />}
    </>
  );
}
