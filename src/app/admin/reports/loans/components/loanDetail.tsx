import React from 'react';
import { t } from '@lingui/core/macro';
import { Modal, Skeleton, Tabs } from 'antd';

import Invoices from '@/app/[locale]/backoffice/loans/components/invoices';
import LoanInfo from '@/app/[locale]/backoffice/loans/components/loan';
import { useGetLoanByIdQuery } from '@/gql/query/loan/getLoanById.generated';
// import { usePaymentPaymentQuery } from '@/gql/query/payment/payment/payment.generated';

type Props = {
  close: () => void;
  id: string | undefined;
};

export default function LoanDetailModal({ id, close }: Props) {
  const { data, loading } = useGetLoanByIdQuery({ variables: { id: id! } });
  const loan = data?.loan?.__typename === 'LoanRegular' ? data?.loan : undefined;
  console.log('loan details', loan);
  return (
    <Modal onCancel={close} title={t`Invoices`} open width="75%" footer={false}>
      {loading && <Skeleton />}
      <Tabs
        defaultActiveKey="1"
        type="card"
        items={[
          { label: t`Loan Info`, key: '1', children: loan && <LoanInfo loan={loan} /> },
          { label: t`Invoices`, key: '2', children: loan && <Invoices loan={loan} /> },
        ]}
      />
    </Modal>
  );
}
