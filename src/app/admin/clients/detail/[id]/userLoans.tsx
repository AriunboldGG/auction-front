import React from 'react';
import { ICellRendererParams } from '@ag-grid-community/core';
import { gql } from '@apollo/client';
import { t } from '@lingui/core/macro';

import UserLoansDashboard from '@/app/[locale]/backoffice/clients/components/userLoansDashboard';
import {
  cellRenderLoanStatus,
  cellRenderPenalty,
  cellRenderQuality,
} from '@/app/[locale]/backoffice/loans/components/cellRenderer';
import LoanDetailModal from '@/app/[locale]/backoffice/loans/components/loanDetail';
import GraphGrid, { GraphQuery } from '@/components/ag-grid/GraphGrid';
import { LoanQuality, LoanStatus } from '@/gql/graphql';
import { GetUserQuery } from '@/gql/query/user/getUser.generated';
import { formatGidToInt, formatMoney } from '@/utils/helper';
type UserStatProps = {
  data: GetUserQuery['user'];
};

export default function UserLoans({ data }: UserStatProps) {
  const userId = data?.id || '';
  const [loanId, setLoanId] = React.useState<string | undefined>(undefined);

  const handleLoanSelect = (loanData: ICellRendererParams['data']) => {
    setLoanId(loanData.id);
  };

  const renderPinnedColumn = ({ data: rowData }: ICellRendererParams) => (
    <div className="flex flex-row items-center gap-2">
      <span className="cursor-pointer text-primary" onClick={() => handleLoanSelect(rowData)}>
        {rowData.number}
      </span>
    </div>
  );

  const renderLoanId = ({ value }: ICellRendererParams) => (
    <div className="flex flex-row items-center gap-2">
      <span className="cursor-pointer">{formatGidToInt(value)}</span>
    </div>
  );

  // @ts-ignore
  return (
    <div>
      <UserLoansDashboard user={data} />
      <GraphGrid
        graphQuery={generateGraphQuery(userId)}
        parseResponse={(d) => ({ rows: d.data?.loans?.nodes, total: d.data?.loans?.totalCount })}
        pagination={true}
        columnDefs={[
          {
            headerName: 'No',
            field: 'id',
            width: 70,
            valueGetter: 'node.rowIndex + 1',
            sortable: false,
            filter: false,
          },
          {
            headerName: t`Loan ID`,
            field: 'id',
            type: 'number',
            width: 200,
            filter: false,
            cellStyle: { textAlign: 'start', fontSize: '14px', color: 'black', fontWeight: 'bold' },
            cellRenderer: renderLoanId,
          },
          {
            headerName: t`Number`,
            field: 'number',
            width: 200,
            cellStyle: { textAlign: 'start', fontSize: '14px', color: 'black', fontWeight: 'bold' },
            cellRenderer: renderPinnedColumn,
          },
          {
            headerName: t`Status`,
            cellRenderer: cellRenderLoanStatus,
            field: 'status',
            sortable: true,
            filter: 'agSetColumnFilter',
            filterParams: {
              newRowsAction: 'keep',
              width: 50,
              values: Object.keys(LoanStatus).map((key) => key.toLowerCase()),
            },
          },
          {
            headerName: t`Total Amount`,
            field: 'totalAmount',
            filter: false,
            cellStyle: { textAlign: 'start', fontSize: '14px', color: 'black', fontWeight: 'bold' },
            valueFormatter: (params) => formatMoney(params.value) || '',
          },
          {
            headerName: t`Amount`,
            field: 'amount',
            filter: false,
            cellStyle: { textAlign: 'start', fontSize: '14px', color: 'black', fontWeight: 'bold' },
            valueFormatter: (params) => formatMoney(params.value) || '',
          },
          {
            headerName: t`Balance`,
            field: 'balance',
            filter: false,
            cellStyle: { textAlign: 'start', fontSize: '14px' },
            valueFormatter: (params) => formatMoney(params.value) || '',
          },
          {
            field: 'totalPenalty',
            type: ['number', 'money'],
            filter: false,
            headerName: t`Total penalty`,
            cellDataType: 'number',
            cellRenderer: cellRenderPenalty,
          },
          {
            field: 'quality',
            type: 'text',
            headerName: t`Quality`,
            cellRenderer: cellRenderQuality,
            filter: 'agSetColumnFilter',
            filterParams: {
              width: 60,
              newRowsAction: 'keep',
              values: Object.keys(LoanQuality).map((key) => key.toLowerCase()),
            },
          },
          {
            headerName: t`Product`,
            cellStyle: { textAlign: 'start', fontSize: '14px', color: 'black', fontWeight: 'bold' },
            field: 'product.name',
            sortable: true,
            filter: true,
            width: 150,
          },
          // { headerName: 'Division Period', field: 'product.divisionPeriod', sortable: true, filter: true, width: 100 },
          // { headerName: 'Duration', field: 'product.duration', sortable: true, filter: true, width: 100 },
          // { headerName: 'Duration Unit', field: 'product.durationUnit', sortable: true, filter: true, width: 100 },
          { headerName: t`Merchant`, field: 'merchant.name', width: 150 },
          { headerName: t`Store`, field: 'store.name', width: 150 },
          {
            headerName: t`Start date`,
            type: 'date',
            field: 'startDate',
            cellStyle: { textAlign: 'center', color: 'green', fontWeight: 'bold', borderRight: '1px solid #f0f0f0' },
          },
          {
            headerName: t`End date`,
            field: 'endDate',
            type: 'date',
            cellStyle: { textAlign: 'center', color: 'green', fontWeight: 'bold', borderRight: '1px solid #f0f0f0' },
          },
          {
            headerName: t`Closed date`,
            type: 'date',
            field: 'closedAt',
            cellStyle: { textAlign: 'center', color: 'green', fontWeight: 'bold', borderRight: '1px solid #f0f0f0' },
          },
        ]}
        getRowId={(row) => row.data.id}
        cellSelection
        serverSideInitialRowCount={1}
        blockLoadDebounceMillis={50}
        className="w-full"
      />
      {loanId && <LoanDetailModal id={loanId} close={() => setLoanId(undefined)} />}
    </div>
  );
}

function generateGraphQuery(userId: string): GraphQuery {
  return (request, filter, sort) => {
    const filterWithUserId = { ...filter, userId: { eq: formatGidToInt(userId) } };
    return {
      query: gql`
        query getUserLoans($first: Int, $offset: Int, $filter: LoanFilter) {
          loans(first: $first, offset: $offset, filter: $filter) {
            totalCount ${request.startRow! > 0 ? '@include(if: false)' : ''}
            nodes {
              id
              number
              status
              totalAmount
              amount
              balance
              quality
              totalPenalty
              product{
                id
                name
                maxLoanAmount
                minLoanAmount
                status
                divisionPeriod
                duration
                durationUnit
              }
              store {
                id
                name
              }
              merchant {
                id
                name
              }
              invoices {
                id
                number
                status
                amount
                payDate
                percentage
              }
              startDate
              endDate
              closedAt
            }
          }
        }
      `,
      variables: {
        offset: request.startRow,
        first: 20,
        filter: filterWithUserId,
        sort,
      },
      fetchPolicy: 'network-only',
    };
  };
}
