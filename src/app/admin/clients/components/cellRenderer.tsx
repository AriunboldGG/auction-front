import React from 'react';
import { ICellRendererParams } from '@ag-grid-community/core';
import { t } from '@lingui/core/macro';
import { Tag } from 'antd';

import { TransactionStatus, WalletTransactionTypeCode } from '@/gql/graphql';

export const renderTypeCode = ({ value }: ICellRendererParams) => {
  switch (value) {
    case WalletTransactionTypeCode.Credit:
      return <Tag color="red">{t`credit`.toUpperCase()}</Tag>;
    case WalletTransactionTypeCode.Debit:
      return <Tag color="green">{t`debit`.toUpperCase()}</Tag>;
    default:
      return <Tag>{t`Unknown`}</Tag>;
  }
};

export const renderTransactionStatus = ({ value }: ICellRendererParams) => {
  switch (value) {
    case TransactionStatus.Pending:
      return <Tag color="orange">{t`pending`.toUpperCase()}</Tag>;
    case TransactionStatus.Authorized:
      return <Tag color="green">{t`authorized`.toUpperCase()}</Tag>;
    case TransactionStatus.Rejected:
      return <Tag color="red">{t`rejected`.toUpperCase()}</Tag>;
    default:
      return <Tag>{t`Unknown`}</Tag>;
  }
};
