import React, { useState } from 'react';
import { t } from '@lingui/core/macro';
import { Button, Table, Tag, Typography } from 'antd';
import dayjs from 'dayjs';

import InvoiceDetail from '@/app/[locale]/backoffice/loans/components/invoiceDetail';
import InvoiceRefundModal from '@/app/[locale]/backoffice/loans/components/refundModal';
import { InvoiceStatus } from '@/gql/graphql';
import { GetLoanByIdQuery } from '@/gql/query/loan/getLoanById.generated';
import { formatGidToInt, formatMoney } from '@/utils/helper';

const { Paragraph } = Typography;

type Props = {
  loan: Extract<GetLoanByIdQuery['loan'], { __typename?: 'LoanRegular' }>;
};

export default function Invoices({ loan }: Props) {
  const [invoiceId, setInvoiceId] = useState<string | undefined>(undefined);
  const [invoiceDetail, setInvoiceDetail] = useState(false);
  const [refundModal, setRefundModal] = useState(false);

  const renderStatus = ({ value }: { value: InvoiceStatus }) => {
    switch (value) {
      case InvoiceStatus.Pending:
        return <Tag color="blue">{t`Pending`}</Tag>;
      case InvoiceStatus.Overdue:
        return <Tag color="red">{t`Overdue`}</Tag>;
      case InvoiceStatus.Paid:
        return <Tag color="green">{t`Paid`}</Tag>;
      case InvoiceStatus.Cancelled:
        return <Tag color="yellow">{t`Cancelled`}</Tag>;
      default:
        return <Tag>{t`Unknown`}</Tag>;
    }
  };

  const find_invoice = (id: string) => loan?.invoices?.filter((item) => item.id === id)[0];

  const renderButton = (id: string) => {
    const invoice = find_invoice(id);
    if (!invoice?.canRefund) return null;
    return (
      <Button
        type="primary"
        size="small"
        onClick={() => {
          setInvoiceId(id);
          setRefundModal(true);
        }}
      >
        {t`Refund`}
      </Button>
    );
  };

  return (
    <>
      <Table
        bordered
        rowKey="id"
        pagination={{ pageSize: 5 }} // Add pagination
        scroll={{ x: 'max-content' }} // Enable horizontal scroll for small screens
        columns={[
          {
            title: 'ID',
            key: 'id',
            render: ({ id }) => (
              <span
                className="cursor-pointer font-bold text-primary"
                onClick={() => {
                  setInvoiceId(id);
                  setInvoiceDetail(true);
                }}
              >
                {formatGidToInt(id)}
              </span>
            ),
            responsive: ['sm'], // Only show on small screens and up
          },
          {
            title: t`Number`,
            key: 'number',
            render: ({ number }) => <Paragraph copyable>{number.toUpperCase()}</Paragraph>,
          },
          {
            title: t`Amount`,
            dataIndex: 'amount',
            key: 'amount',
            render: (amount: number) => <strong style={{ color: 'black' }}>{formatMoney(amount)}</strong>,
          },
          {
            title: t`Status`,
            dataIndex: 'status',
            key: 'status',
            render: (status: string) => renderStatus({ value: status as InvoiceStatus }),
          },
          {
            title: t`Total penalty`,
            dataIndex: 'totalPenalty',
            key: 'totalPenalty',
            render: (totalPenalty: number) => formatMoney(totalPenalty),
          },
          {
            title: t`overdue_count`,
            dataIndex: 'overdue_count',
            key: 'overdue_count',
            render: (overdue_count: number) => formatMoney(overdue_count),
          },

          {
            title: t`Pay date`,
            dataIndex: 'payDate',
            key: 'payDate',
            render: (payDate: string) => dayjs(payDate).format('YYYY-MM-DD HH:mm:ss'),
          },
          {
            title: t`Paid at`,
            dataIndex: 'paidAt',
            key: 'paidAt',
            render: (paidAt: string) => (paidAt ? dayjs(paidAt).format('YYYY-MM-DD HH:mm:ss') : ''),
          },
          {
            render: ({ id }) => renderButton(id),
            responsive: ['sm'], // Only show on small screens and up
          },
        ]}
        dataSource={loan?.invoices}
      />
      {invoiceDetail && (
        <InvoiceDetail
          id={invoiceId}
          close={() => {
            setInvoiceId(undefined);
            setInvoiceDetail(false);
          }}
        />
      )}
      {refundModal && (
        <InvoiceRefundModal
          close={() => {
            setInvoiceId(undefined);
            setRefundModal(false);
          }}
          loan={loan}
          invoiceId={invoiceId!}
        />
      )}
    </>
  );
}
