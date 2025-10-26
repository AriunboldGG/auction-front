'use client';

import React, { useRef } from 'react';
import { FaRotate } from 'react-icons/fa6';
import { gql } from '@apollo/client';
import { t } from '@lingui/core/macro';
import { Button } from 'antd';
import { useParams } from 'next/navigation';

import { renderTransactionStatus, renderTypeCode } from '@/app/[locale]/backoffice/clients/components/cellRenderer';
import GraphGrid, { GraphQuery } from '@/components/ag-grid/GraphGrid';
import { SortDirection, TransactionStatus, WalletTransactionTypeCode } from '@/gql/graphql';

export default function Settlements() {
  const params = useParams<{ id: string }>();
  const gridRef = useRef<GraphGrid>(null);
  const [title, setTitle] = React.useState(params?.id);

  return (
    <>
      <div className="mb-7.5 mt-1.5 flex items-center justify-between">
        <div className="flex items-center">
          <h3 className="text-lg font-bold text-black">{title}</h3>
        </div>
        <div className="flex items-center gap-3">
          <Button size="large" onClick={() => gridRef.current?.api.refreshServerSide({ purge: true })}>
            <FaRotate />
          </Button>
        </div>
      </div>
      <GraphGrid
        ref={gridRef}
        graphQuery={generateGraphQuery(params.id)}
        parseResponse={(d) => {
          const s = d.data?.node?.sales;
          setTitle(d.data?.node?.description);
          return { rows: s?.nodes, total: s.totalCount };
        }}
        rowSelection={{
          mode: 'multiRow',
          enableClickSelection: false,
          checkboxes: true,
          headerCheckbox: true,
          isRowSelectable: ({ data }) => data?.status != 'authorized',
          selectAll: 'all',
        }}
        columnDefs={[
          { headerName: t`ID`, field: 'id', width: 100, type: 'gid' },
          { headerName: t`Wallet name`, field: 'wallet.name', width: 180, graph: 'wallet {id name, currency}' },
          { headerName: t`Wallet name`, field: 'wallet.name', width: 180, graph: 'wallet { owner, currency}' },
          {
            headerName: t`Type`,
            field: 'typeCode',
            cellRenderer: renderTypeCode,
            filter: 'agSetColumnFilter',
            filterParams: {
              newRowsAction: 'keep',
              values: Object.keys(WalletTransactionTypeCode).map((value) => value.toLowerCase()),
            },
          },
          { headerName: t`Description`, field: 'description' },
          { headerName: t`Category`, field: 'category' },
          { headerName: t`Source amount`, field: 'source.amount', graph: false, type: ['number', 'money'] },
          { headerName: t`Amount`, field: 'amount', type: ['number', 'money'] },
          { headerName: t`Merchant Fee`, field: 'merchantFee', type: ['number', 'money'] },
          { headerName: t`System Fee`, field: 'transactionFee', type: ['number', 'money'] },
          {
            headerName: t`Status`,
            field: 'status',
            cellRenderer: renderTransactionStatus,
            filter: 'agSetColumnFilter',
            filterParams: { newRowsAction: 'keep', values: Object.keys(TransactionStatus).map((value) => value.toLowerCase()) },
          },
          {
            headerName: t`Due date`,
            field: 'dueDate',
            sort: 'desc',
            type: 'date',
            cellStyle: { textAlign: 'center', color: 'green', fontWeight: 'bold' },
          },
        ]}
        getRowId={(row) => row.data.id}
        cellSelection
        pagination={true}
        noRowsOverlayComponent={noRowsOverlayComponent}
      />
    </>
  );
}

const noRowsOverlayComponent = () => <div className="flex items-center justify-center">{t`No data`}</div>;

function generateGraphQuery(id: string): GraphQuery {
  return (request, filter, sort, columns) => {
    if (!sort || Object.keys(sort).length === 0) sort = { field: 'createdAt', direction: SortDirection.Desc };

    return {
      query: gql`
        query GetSettlements($first: Int, $offset: Int, $filter: WalletTransactionFilter, $sort: SortFilter, $id: ID!) {
          node(id: $id){
            ... on Transaction {
              id
              description
              sales(first: $first, offset: $offset, filter: $filter, sort: $sort) {
                totalCount
                __typename
                nodes {
                  id
                  ${columns.join()}
                  source {
                    ... on LoanRegular {
                      id
                      amount
                    }
                    ... on LoanLong {
                      id
                      amount
                    }
                    ... on LoanModification {
                      id
                      amount
                    }
                  }
                }
              }
            }
          }
        }
      `,
      variables: {
        offset: request.startRow,
        first: request.endRow! - request.startRow!,
        filter: { ...filter, category: { eq: 'sales' } },
        sort,
        id,
      },
      fetchPolicy: 'network-only',
    };
  };
}
