import React from 'react';
import { ICellRendererParams } from '@ag-grid-community/core';
import { t } from '@lingui/core/macro';
import { Tag } from 'antd';

import AgGridSimple from '@/components/ag-grid/AgGridSimple';
import { CreditScoreTransactionTypeCode } from '@/gql/graphql';
import { GetUserQuery } from '@/gql/query/user/getUser.generated';
type UserStatProps = {
  data: Extract<GetUserQuery['user'], { __typename?: 'User' }> | null;
};

const renderCodeType = ({ value }: ICellRendererParams) => {
  switch (value) {
    case CreditScoreTransactionTypeCode.Debit:
      return <Tag color="green">{t`Debit`}</Tag>;
    case CreditScoreTransactionTypeCode.Credit:
      return <Tag color="red">{t`Credit`}</Tag>;
    default:
      return <Tag color="default">{t`Unknown`}</Tag>;
  }
};
export default function userCreditScoreTransaction({ data }: UserStatProps) {
  return (
    <div>
      <AgGridSimple
        columnDefs={[
          { headerName: 'No', field: 'id', valueGetter: 'node.rowIndex + 1', sortable: false, filter: false },
          { headerName: t`Amount`, field: 'amount', sortable: true, filter: true, type: ['number', 'money'] },
          { headerName: t`Balance`, field: 'balance', sortable: true, filter: true, type: ['number', 'money'] },
          { headerName: t`Type`, field: 'typeCode', sortable: true, filter: true, cellRenderer: renderCodeType },
          { headerName: t`Description`, width: 250, field: 'description', sortable: true, filter: true },
          { headerName: t`Created at`, field: 'createdAt', sortable: true, filter: true },
          { headerName: t`Updated at`, field: 'updatedAt', sortable: true, filter: true },
        ]}
        rowData={data?.creditTransactions?.nodes}
      />
    </div>
  );
}
