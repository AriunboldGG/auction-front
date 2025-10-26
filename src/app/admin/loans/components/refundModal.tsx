import React from 'react';
import { t } from '@lingui/core/macro';
import { Descriptions, Modal, notification, Result } from 'antd';

import { useInvoiceRefundMutation } from '@/gql/mutation/loan/invoice/refund.generated';
import { GetLoanByIdQuery } from '@/gql/query/loan/getLoanById.generated';
import { formatMoney } from '@/utils/helper';

type Props = {
  close: () => void;
  loan: Extract<GetLoanByIdQuery['loan'], { __typename?: 'LoanRegular' }>;
  invoiceId: string;
};

export default function InvoiceRefundModal({ loan, close, invoiceId }: Props) {
  const [refund, { loading }] = useInvoiceRefundMutation();
  return (
    <Modal
      open
      onCancel={() => {
        close();
      }}
      okButtonProps={{ loading }}
      onOk={() => {
        refund({ variables: { input: { id: invoiceId as string } } }).then(() => {
          notification.success({ message: t`Refund success` });
        });
        close();
      }}
    >
      <Result
        status="warning"
        title={t`Are you sure refund this invoice?`}
        extra={
          <>
            <Descriptions bordered>
              <Descriptions.Item span={12} label={t`Bank name`}>
                {loan?.user?.bankAccount?.bank?.name}
              </Descriptions.Item>
              <Descriptions.Item span={12} label={t`Bank account`}>
                {loan?.user?.bankAccount?.number}
              </Descriptions.Item>
              <Descriptions.Item span={12} label={t`Account name`}>
                {loan?.user?.bankAccount?.name}
              </Descriptions.Item>
              <Descriptions.Item span={12} label={t`Refund amount`}>
                {formatMoney(loan?.invoices?.filter((item) => item.id === invoiceId)[0].totalAmount)}
              </Descriptions.Item>
            </Descriptions>
          </>
        }
      />
    </Modal>
  );
}
