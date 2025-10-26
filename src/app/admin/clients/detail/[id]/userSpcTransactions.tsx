import React from 'react';
import { gql } from '@apollo/client';
import { t } from '@lingui/core/macro';

import { renderTransactionStatus, renderTypeCode } from '@/app/[locale]/backoffice/clients/components/cellRenderer';
import GraphGrid, { GraphQuery } from '@/components/ag-grid/GraphGrid';
import { TransactionStatus, WalletTransactionTypeCode } from '@/gql/graphql';
import { formatGidToInt } from '@/utils/helper';

type UserStatProps = {
  walletId: string;
};

export default function UserSpcTransactions({ walletId }: UserStatProps) {
  return (
    <GraphGrid
      graphQuery={generateGraphQuery(walletId)}
      parseResponse={(d) => ({ rows: d.data?.walletTransactions?.nodes, total: d.data?.walletTransactions?.totalCount })}
      columnDefs={[
        { headerName: t`ID`, field: 'id', width: 100, type: 'gid' },
        { headerName: t`Number`, field: 'number', sortable: true, type: 'bold' },
        { headerName: t`Wallet name`, field: 'wallet.name', width: 300, graph: 'wallet {id name}' },
        { headerName: t`Currency`, field: 'wallet.currency', filter: false, graph: 'wallet {id currency}' },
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
        { headerName: t`Amount`, field: 'amount', type: ['number', 'money'] },
        {
          headerName: t`Status`,
          field: 'status',
          cellRenderer: renderTransactionStatus,
          filter: 'agSetColumnFilter',
          filterParams: {
            newRowsAction: 'keep',
            values: Object.keys(TransactionStatus).map((value) => value.toLowerCase()),
          },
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
      serverSideInitialRowCount={1}
      blockLoadDebounceMillis={50}
      className="w-full"
    />
  );
}

function generateGraphQuery(walletId: string): GraphQuery {
  return (request, filter, sort) => {
    // Add walletId to the filter, assuming walletId is available in the scope
    const filterWithWalletId = { ...filter, walletId: { eq: formatGidToInt(walletId) } };

    // Return the query and variables object
    return {
      query: gql`
        query useWalletTransactionsQuery($first: Int, $offset: Int, $filter: WalletTransactionFilter, $sort: SortFilter) {
          walletTransactions(first: $first, offset: $offset, filter: $filter, sort: $sort) {
            totalCount
            nodes {
              id
              number
              walletId
              status
              amount
              description
              wallet {
                id
                name
                currency
              }
              category
              typeCode
              transactionAt
              user {
                id
                email
                firstName
                lastName
              }
              balance
              dueDate
              createdAt
              updatedAt
            }
          }
        }
      `,
      variables: {
        offset: request.startRow,
        first: request.endRow! - request.startRow!,
        filter: filterWithWalletId, // Use the modified filter with walletId
        sort, // Pass the sort object
      },
      fetchPolicy: 'network-only', // Ensures fresh data fetch
    };
  };
}
