'use client';

import React, { useRef } from 'react';
import { ICellRendererParams } from '@ag-grid-community/core';
import { gql } from '@apollo/client';
import { t } from '@lingui/core/macro';
import { Tag } from 'antd';

import GraphGrid, { GraphQuery } from '@/components/ag-grid/GraphGrid';
import { PaymentState } from '@/gql/graphql';
import { formatGidToInt } from '@/utils/helper';

type Props = {
  invoiceId?: string;
};

export default function PaymentsForInvoice({ invoiceId }: Props) {
  const gridRef = useRef<GraphGrid>(null);

  const renderStatus = ({ value }: ICellRendererParams) => {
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
  return (
    <>
      <GraphGrid
        ref={gridRef}
        graphQuery={generateGraphQuery({ invoiceId })}
        autoSizeStrategy={{ type: 'fitCellContents' }}
        components={[renderStatus]}
        parseResponse={(d: any) => ({ rows: d.data?.paymentPayments?.nodes, total: d.data?.paymentPayments.totalCount })}
        columnDefs={[
          {
            headerName: t`ID`,
            field: 'id',
            filter: false,
            width: 100,
            valueFormatter: (params) => formatGidToInt(params.value).toString(),
          },
          {
            field: 'amount',
            headerName: t`Amount`,
            type: 'money',
            cellStyle: { textAlign: 'start', fontSize: '14px', color: 'black', fontWeight: 'bold' },
          },
          {
            field: 'number',
            headerName: t`Number`,
          },
          {
            field: 'method.name',
            headerName: t`Method`,
            graph: 'method {name}',
          },
          {
            field: 'methodFee',
            headerName: t`Method fee`,
            type: 'money',
          },
          {
            field: 'state',
            headerName: t`Status`,
            type: 'text',
            filter: 'agSetColumnFilter',
            filterParams: {
              newRowsAction: 'keep',
              values: Object.keys(PaymentState).map((value) => value.toLowerCase() as string),
            },
            cellRenderer: renderStatus,
          },
          {
            field: 'cvvResponseMessage',
            valueFormatter: (params) => (params.value ? String(params.value).toUpperCase() : ''),
            headerName: t`Response`,
            filter: false,
            cellStyle: { textAlign: 'start', fontSize: '14px', color: 'black', fontWeight: 'italic' },
            type: 'text',
          },
          {
            field: 'createdAt',
            headerName: t`Created at`,
            type: 'date',
          },
        ]}
        getRowId={(row) => row.data.id}
        cellSelection
        serverSideInitialRowCount={1}
        blockLoadDebounceMillis={50}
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
          query GetPayments ($first: Int, $offset: Int, $filter: PaymentPaymentFilter, $sort: SortFilter) {
              paymentPayments (first: $first, offset: $offset, filter: $filter, sort: $sort) {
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
