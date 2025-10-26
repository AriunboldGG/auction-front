'use client';
import React from 'react';

import { useParams } from '@/components/navigation';
import { useGetMerchantByIdQuery } from '@/gql/query/merchant/merchantById.generated';

import MerchantForm from '../../components/form';

export default function UpdateMerchant() {
  const params = useParams<{ id: string }>();
  const { data, loading } = useGetMerchantByIdQuery({ variables: { id: params.id }, skip: !params.id });

  if (loading) return <div>Loading...</div>;
  if (data?.merchant?.__typename !== 'Merchant') return <h1>Merchant detail cannot fetched</h1>;

  return (
    <>
      {loading && <div>Loading...</div>}
      {data?.merchant && <MerchantForm merchant={data.merchant} />}
    </>
  );
}
