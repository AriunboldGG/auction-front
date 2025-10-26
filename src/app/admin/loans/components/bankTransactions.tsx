'use client';

import React, { useRef } from 'react';
import { ICellRendererParams } from '@ag-grid-community/core';
import { gql } from '@apollo/client';
import { t } from '@lingui/core/macro';
import { Tag } from 'antd';

import GraphGrid, { GraphQuery } from '@/components/ag-grid/GraphGrid';
import { formatGidToInt, formatMoney } from '@/utils/helper';

type Props = {
  invoiceId?: string;
};

export default function BankTransactionsForInvoice({ invoiceId }: Props) {
  const gridRef = useRef<GraphGrid>(null);

  const renderAmount = (val: number) =>
    val > 0 ? <Tag color="green">{formatMoney(val)}</Tag> : <Tag color="red">{formatMoney(val)}</Tag>;

  const renderRecognized = ({ data }: ICellRendererParams) =>
    data?.targetType !== '' && data?.targetId ? <Tag color="green">{t`Recognized`}</Tag> : <Tag>{t`Unrecognized`}</Tag>;
  return (
    <>
      <GraphGrid
        ref={gridRef}
        graphQuery={generateGraphQuery({ invoiceId })}
        parseResponse={(d) => ({ rows: d.data?.bankTransactions?.nodes, total: d.data?.bankTransactions.totalCount })}
        columnDefs={[
          { field: 'id', headerName: t`ID`, type: 'id', hide: true },
          { field: 'account', headerName: t`Account`, type: 'text' },
          { field: 'amount', headerName: t`Amount`, type: 'number', cellRenderer: (params) => renderAmount(params.value) },
          { headerName: t`Recognized ?`, type: 'text', filter: false, sortable: false, cellRenderer: renderRecognized },
          { headerName: t`Is captured?`, type: 'boolean', field: 'isCaptured' },
          { field: 'description', headerName: t`Description`, type: 'text' },
          { field: 'customDescription', headerName: t`Custom description`, type: 'text' },
          { field: 'ref', headerName: t`Ref`, type: 'text' },
          {
            field: 'transactionDate',
            headerName: t`Transaction date`,
            type: 'date',
            sortingOrder: ['desc', null],
            sortable: true,
            sort: 'desc',
          },
          { field: 'customerName', headerName: t`Customer name`, type: 'text' },
          { field: 'customerAccount', headerName: t`Customer account`, type: 'text' },
          { field: 'customerBank', headerName: t`Customer bank`, type: 'text' },
          { field: 'targetType', sortable: false, filter: false },
          { field: 'targetId', sortable: false, filter: false },
        ]}
        getRowId={(row) => row.data.id}
        cellSelection
        serverSideInitialRowCount={1}
        blockLoadDebounceMillis={50}
        pagination={true}
        paginationPageSize={20}
        className="w-full"
      />
    </>
  );
}

function generateGraphQuery({ invoiceId }: Props): GraphQuery {
  return (request, filter, sort, columns) => {
    let modifiedFilter = filter;
    if (invoiceId)
      modifiedFilter = { ...filter, targetId: { eq: formatGidToInt(invoiceId) }, targetType: { eq: 'Loan::Invoice' } };
    return {
      query: gql`
        query GetPayments ($first: Int, $offset: Int, $filter: BankTransactionFilter, $sort: SortFilter) {
          bankTransactions (first: $first, offset: $offset, filter: $filter, sort: $sort) {
            totalCount
            nodes {
              id
              ${columns.join()}
            }
          }
        }
      `,
      variables: {
        offset: request.startRow,
        first: request.endRow! - request.startRow!,
        filter: modifiedFilter,
        sort: sort,
      },
      fetchPolicy: 'network-only',
    };
  };
}
