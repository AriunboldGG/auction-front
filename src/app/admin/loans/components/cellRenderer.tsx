import React from 'react';
import { ICellRendererParams } from '@ag-grid-community/core';
import { t } from '@lingui/core/macro';
import { Tag } from 'antd';

import { InvoiceStatus, LoanQuality, LoanStatus, PaymentState, PenaltyStatus } from '@/gql/graphql';
import { formatMoney } from '@/utils/helper';

export const renderLoanStatus = (status: LoanStatus | undefined) => {
  switch (status) {
    case LoanStatus.Active:
      return <Tag color="blue">{t`Active`}</Tag>;
    case LoanStatus.Rejected:
      return <Tag color="red">{t`Rejected`}</Tag>;
    case LoanStatus.Closed:
      return <Tag color="green">{t`Closed`}</Tag>;
    case LoanStatus.Canceled:
      return <Tag color="red">{t`Canceled`}</Tag>;
    case LoanStatus.Expired:
      return <Tag color="red">{t`Expired`}</Tag>;
    case LoanStatus.Pending:
      return <Tag color="orange">{t`Pending`}</Tag>;
    case LoanStatus.Refunded:
      return <Tag color="red">{t`Refunded`}</Tag>;
    case LoanStatus.SystemRejected:
      return <Tag color="red">{t`System Rejected`}</Tag>;
    default:
      return <Tag>{t`Unknown`}</Tag>;
  }
};

export const renderLoanQuality = (quality: LoanQuality | undefined) => {
  switch (quality) {
    case 'overdue':
      return <Tag color="#FFB304">{t`Overdue`}</Tag>;
    case 'normal':
      return <Tag color="rgb(0, 69, 255)">{t`Normal`}</Tag>;
    default:
      return <Tag>{t`Unknown`}</Tag>;
  }
};

export const cellRenderLoanStatus = ({ value }: ICellRendererParams) => renderLoanStatus(value);

export const cellRenderQuality = ({ value }: ICellRendererParams) => renderLoanQuality(value);

export const cellRenderPenalty = ({ value }: ICellRendererParams) => {
  if (value > 0) return <Tag color="red">{formatMoney(value, '₮', 0, false)}</Tag>;
  return <Tag>{value}</Tag>;
};

export const cellRenderPenaltyStatus = ({ value }: ICellRendererParams) => {
  switch (value) {
    case PenaltyStatus.Paid:
      return <Tag color="green">{t`Paid`}</Tag>;
    case PenaltyStatus.Cancelled:
      return <Tag color="red">{t`Cancelled`}</Tag>;
    case PenaltyStatus.Pending:
      return <Tag color="orange">{t`Pending`}</Tag>;
    default:
      return <Tag>{t`Unknown`}</Tag>;
  }
};

export const cellRenderPaymentStatus = ({ value }: ICellRendererParams) => {
  switch (value) {
    case PaymentState.Pending:
      return <Tag color="#FFB304">{t`Pending`}</Tag>;
    case PaymentState.Completed:
      return <Tag color="green">{t`Paid`}</Tag>;
    case PaymentState.Failed:
      return <Tag color="red">{t`Failed`}</Tag>;
    default:
      return <Tag>{t`Unknown`}</Tag>;
  }
};

export const cellRenderInvoiceStatus = ({ value }: ICellRendererParams) => {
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
