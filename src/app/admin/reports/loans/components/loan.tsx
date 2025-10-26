import React from 'react';
import { t } from '@lingui/core/macro';
import { Descriptions, Typography } from 'antd';

import { renderLoanQuality, renderLoanStatus } from '@/app/[locale]/backoffice/loans/components/cellRenderer';
import { GetLoanByIdQuery } from '@/gql/query/loan/getLoanById.generated';
import { formatMoney } from '@/utils/helper';

const { Paragraph } = Typography;

type Props = {
  loan: Extract<GetLoanByIdQuery['loan'], { __typename?: 'LoanRegular' }>;
};

// Common styles for all `p` elements
const descriptionTextStyle = {
  fontSize: '14px',
  color: 'black',
  fontWeight: 'bold',
};

export default function LoanInfo({ loan }: Props) {
  return (
    <Descriptions bordered>
      <Descriptions.Item span={4} label={t`Number`} labelStyle={{ width: 300 }}>
        <Paragraph style={descriptionTextStyle} copyable>
          {loan?.number}
        </Paragraph>
      </Descriptions.Item>
      <Descriptions.Item span={4} label={t`Status`} labelStyle={{ width: 300 }}>
        <Paragraph style={descriptionTextStyle}>{renderLoanStatus(loan?.status)}</Paragraph>
      </Descriptions.Item>
      <Descriptions.Item span={4} label={t`Quality`} labelStyle={{ width: 300 }}>
        <Paragraph style={descriptionTextStyle}>{renderLoanQuality(loan?.quality)}</Paragraph>
      </Descriptions.Item>
      <Descriptions.Item span={4} label={t`overdue_count`} labelStyle={{ width: 300 }}>
        <Paragraph style={descriptionTextStyle}>{loan?.preferences?.overdue_count}</Paragraph>
      </Descriptions.Item>
      <Descriptions.Item span={4} label={t`Amount`}>
        <p style={descriptionTextStyle}>{formatMoney(loan?.amount)}</p>
      </Descriptions.Item>
      <Descriptions.Item span={4} label={t`User`}>
        <p style={descriptionTextStyle}>{loan?.user?.shortName}</p>
      </Descriptions.Item>
      <Descriptions.Item span={4} label={t`User phone`}>
        <Paragraph style={descriptionTextStyle} copyable>
          {loan?.user?.phone}
        </Paragraph>
      </Descriptions.Item>
      <Descriptions.Item span={4} label={t`Total amount`}>
        <p style={descriptionTextStyle}>{formatMoney(loan?.amount)}</p>
      </Descriptions.Item>
      <Descriptions.Item span={4} label={t`Balance`}>
        <p style={descriptionTextStyle}>{formatMoney(loan?.balance)}</p>
      </Descriptions.Item>
      <Descriptions.Item span={4} label={t`Total penalty`}>
        <p style={{ fontSize: '14px', color: 'red', fontWeight: 'bold' }}>{formatMoney(loan?.totalPenalty)}</p>
      </Descriptions.Item>

      {/*<Descriptions.Item span={4} label={t`Unpaid penalty`}>*/}
      {/*  <p style={{ fontSize: '14px', color: 'red', fontWeight: 'bold' }}>{formatMoney(loan?.totalUnpaidAmount)}</p>*/}
      {/*</Descriptions.Item>*/}
    </Descriptions>
  );
}
