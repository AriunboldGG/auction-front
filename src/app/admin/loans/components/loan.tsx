import React, { useState } from 'react';
import { t } from '@lingui/core/macro';
import { Button, Descriptions, Modal, notification, Typography } from 'antd';

import { renderLoanQuality, renderLoanStatus } from '@/app/[locale]/backoffice/loans/components/cellRenderer';
import Link from '@/components/link';
import { useFixLoanMutation } from '@/gql/mutation/loan/loanFix.generated';
import { GetLoanByIdQuery } from '@/gql/query/loan/getLoanById.generated';
import { formatMoney } from '@/utils/helper';
const { Paragraph } = Typography;

type Props = {
  loan: Extract<GetLoanByIdQuery['loan'], { __typename?: 'LoanRegular' }>;
};

export default function LoanInfo({ loan }: Props) {
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [fix, { loading }] = useFixLoanMutation();

  const handleFixLoan = () => {
    if (!loan?.id) return notification.error({ message: t`Loan ID is missing or invalid` });

    fix({ variables: { input: { id: loan.id as string } } })
      .then(() => notification.success({ message: t`Fix loan success` }))
      .catch((error) => notification.error({ message: t`Fix loan failed`, description: error.message }));

    setIsModalVisible(false); // Close the modal after action
  };

  return (
    <>
      <Descriptions
        size="small"
        labelStyle={{ fontWeight: 'bold', width: 300 }}
        contentStyle={{ fontWeight: 'bold', color: 'black' }}
        bordered
        column={1}
      >
        <Descriptions.Item label="Зээлийг засах">
          <Button
            danger
            onClick={() => setIsModalVisible(true)} // Show the modal
            loading={loading}
          >
            Зээл засах
          </Button>
        </Descriptions.Item>
        <Descriptions.Item label={t`Number`}>
          <Paragraph copyable className="!mb-0">
            {loan?.number}
          </Paragraph>
        </Descriptions.Item>
        <Descriptions.Item label="External ID">
          <Paragraph copyable className="!mb-0">
            {loan?.externalId}
          </Paragraph>
        </Descriptions.Item>
        <Descriptions.Item label={t`Status`}>{renderLoanStatus(loan?.status)}</Descriptions.Item>
        <Descriptions.Item label={t`Quality`}>{renderLoanQuality(loan?.quality)}</Descriptions.Item>
        <Descriptions.Item label={t`Overdue count`}>{loan?.preferences?.overdue_count}</Descriptions.Item>
        <Descriptions.Item label={t`Amount`}>{formatMoney(loan?.amount)}</Descriptions.Item>
        <Descriptions.Item label={t`User`}>
          <Link target="_blank" href={`/backoffice/clients/detail/${loan?.user?.id}`} className="text-brandBlue underline">
            {loan?.user?.shortName}
          </Link>
        </Descriptions.Item>
        <Descriptions.Item label={t`User phone`}>
          <Paragraph copyable className="!mb-0">
            {loan?.user?.phone}
          </Paragraph>
        </Descriptions.Item>
        <Descriptions.Item label={t`Total amount`}>{formatMoney(loan?.amount)}</Descriptions.Item>
        <Descriptions.Item label={t`Balance`}>{formatMoney(loan?.totalPendingInvoiceAmount)}</Descriptions.Item>
        <Descriptions.Item label={t`Total penalty`} style={{ fontSize: '14px', color: 'red', fontWeight: 'bold' }}>
          {formatMoney(loan?.totalPenalty)}
        </Descriptions.Item>
        <Descriptions.Item label={t`Balance`}>{formatMoney(loan?.balance)}</Descriptions.Item>
        <Descriptions.Item label={t`Total paid amount`} style={{ fontSize: '14px', color: 'green', fontWeight: 'bold' }}>
          {formatMoney(loan?.totalPaidAmount)}
        </Descriptions.Item>
        <Descriptions.Item label={t`Total unpaid amount`}>{formatMoney(loan?.totalUnpaidAmount)}</Descriptions.Item>
      </Descriptions>

      {/* Modal for confirmation */}
      <Modal
        title={t`Confirm Fix Loan`}
        open={isModalVisible}
        onOk={handleFixLoan} // Execute mutation on confirmation
        onCancel={() => setIsModalVisible(false)} // Close modal on cancel
        okText={t`Yes`}
        cancelText={t`No`}
      >
        Тухай худалдан авалтын бодолтыг дахин шинээр тооцоолол хийлгэхдээ итгэлтэй байна уу?
      </Modal>
    </>
  );
}
