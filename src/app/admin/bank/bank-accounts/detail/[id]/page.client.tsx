'use client';
import React from 'react';
import { Skeleton } from 'antd';
import { useParams } from 'next/navigation';

import BankAccountForm from '@/app/[locale]/backoffice/bank/bank-accounts/components/form';
import { useGetBankAccountByIdQuery } from '@/gql/query/bankAccount/bankAccountById.generated';

export default function BankAccountDetailPageClient() {
  const params = useParams();

  const { data, loading } = useGetBankAccountByIdQuery({
    variables: { id: params.id?.toString()! },
    fetchPolicy: 'network-only',
    skip: !params.id,
  });

  if (loading) return <Skeleton active />;
  if (data && data.bankAccount) return <BankAccountForm bankAccount={data.bankAccount} />;
}
