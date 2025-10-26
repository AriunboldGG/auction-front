'use client';

import React, { useRef } from 'react';
import { ICellRendererParams } from '@ag-grid-community/core';
import { gql } from '@apollo/client';
import { t } from '@lingui/core/macro';
import { Tag } from 'antd';

import GraphGrid, { GraphQuery } from '@/components/ag-grid/GraphGrid';
import { PenaltyStatus } from '@/gql/graphql';
import { formatGidToInt } from '@/utils/helper';

type Props = {
  invoiceId?: string;
  loanId?: string;
};

export default function Penalties({ invoiceId, loanId }: Props) {
  const gridRef = useRef<GraphGrid>(null);
  const renderStatus = ({ value }: ICellRendererParams) => {
    switch (value) {
      case PenaltyStatus.Pending:
        return <Tag color="#FFB304">{t`Pending`}</Tag>;
      case PenaltyStatus.Paid:
        return <Tag color="rgb(0, 69, 255)">{t`Fee paid at`}</Tag>;
      default:
        return <Tag>{t`Unknown`}</Tag>;
    }
  };
  return (
    <>
      <GraphGrid
        ref={gridRef}
        graphQuery={generateGraphQuery({ invoiceId, loanId })}
        autoSizeStrategy={{ type: 'fitCellContents' }}
        colState="penalties.all"
        rowHeight={40}
        parseResponse={(d) => ({ rows: d.data?.penalties?.nodes, total: d.data?.penalties.totalCount })}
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
            field: 'paidAmount',
            headerName: t`paidAmount`,
            type: 'money',
            cellStyle: { textAlign: 'start', fontSize: '14px', color: 'black', fontWeight: 'bold' },
          },
          {
            field: 'status',
            headerName: t`Status`,
            type: 'text',
            filter: 'agSetColumnFilter',
            filterParams: {
              newRowsAction: 'keep',
              values: Object.keys(PenaltyStatus).map((value) => value.toLowerCase() as string),
            },
            cellRenderer: renderStatus,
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

function generateGraphQuery({ invoiceId, loanId }: Props): GraphQuery {
  return (request, filter, sort, columns) => {
    let modifiedFilter = filter;
    if (invoiceId) modifiedFilter = { ...filter, invoiceId: { eq: formatGidToInt(invoiceId) } };
    if (loanId) modifiedFilter = { ...filter, loanId: { eq: formatGidToInt(loanId) } };
    return {
      query: gql`
          query GetPenalties ($first: Int, $offset: Int, $filter: PenaltyFilter, $sort: SortFilter) {
              penalties (first: $first, offset: $offset, filter: $filter, sort: $sort) {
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
