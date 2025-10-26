'use client';
import React from 'react';
import { Skeleton } from 'antd';

import ContractForm from '@/app/[locale]/backoffice/contracts/components/form';
import { useParams } from '@/components/navigation';
import { useGetContractByIdQuery } from '@/gql/query/contract/contractById.generated';

export default function DocumentTemplateDetail() {
  const params = useParams();
  const { data, loading } = useGetContractByIdQuery({
    variables: { id: params.id?.toString()! },
    fetchPolicy: 'network-only',
    skip: !params.id,
  });

  if (loading) return <Skeleton active />;
  if (data && data.contract) return <ContractForm contract={data.contract} />;
}
