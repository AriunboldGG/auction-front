import React, { useState } from 'react';
import { gql } from '@apollo/client';
import { t } from '@lingui/core/macro';

import GraphGrid, { GraphQuery } from '@/components/ag-grid/GraphGrid';
import Link from '@/components/link';
import { SortDirection, Transaction, TransactionStatus, TransactionWalletType, WalletTransactionFilter } from '@/gql/graphql';
import { formatMoney } from '@/utils/helper';

const transactionAmountRenderer = ({ data }: { data: Transaction }) => (
  <>
    {data.typeCode == 'debit' && <span className="text-success">{formatMoney(data.amount)}</span>}
    {data.typeCode == 'credit' && <span className="text-danger">{formatMoney(-data.amount!)}</span>}
  </>
);

const transactionSourceRenderer = ({ data }: { data: Transaction }) => (
  <>
    {(data.sourceType == 'Loan::Loan' || data.sourceType == 'Loan::Loan::Regular' || data.sourceType == 'Loan::Loan::Long') && (
      <Link className="text-primary" href={`/merchant-web/sales/details/${data.sourceId}`}>
        {t`Sales`}
      </Link>
    )}
    {data.sourceType == 'Loan::Modification' && (
      <Link className="text-primary" href={`/merchant-web/disputes/details/${data.sourceId}`}>
        {t`Amount modification`}
      </Link>
    )}

    {data.sourceType == 'Settlement::Settlement' && (
      <Link className="text-primary" href={`/merchant-web/settlements/details/${data.sourceId}`}>
        {t`Sales transfer`}
      </Link>
    )}
  </>
);

interface WalletTransactionGridProps {
  gridRef: React.MutableRefObject<GraphGrid | null>;
  walletId: string;
}

const WalletTransactionGrid = ({ gridRef, walletId }: WalletTransactionGridProps) => {
  const [totalRowCount, setTotalRowCount] = useState<number>(0);

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const parseResponse = (d: any) => {
    const rows = d.data?.walletTransactions?.nodes;
    const total = d.data?.walletTransactions?.totalCount;
    setTotalRowCount(total);
    return { rows, total };
  };

  function generateGraphQuery(wallet_id: string): GraphQuery {
    return (request, filter: WalletTransactionFilter, sort) => {
      if (!sort || Object.keys(sort).length === 0) {
        sort = { field: 'id', direction: SortDirection.Desc };
      }

      filter = {
        walletId: { eq: wallet_id },
        walletType: { eq: TransactionWalletType.FiatWallet },
        status: { eq: TransactionStatus.Authorized },
        ...filter,
      };

      return {
        query: gql`
          query GetTransactionsByWalletId ($first: Int, $offset: Int, $filter: WalletTransactionFilter, $sort: SortFilter) {
            walletTransactions(first: $first, offset: $offset, filter: $filter, sort: $sort) {
              totalCount ${request.startRow! > 0 ? '@include(if: false)' : ''}
              nodes {
                id
                number
                amount
                balance
                transactionAt
                description
                createdAt
                typeCode
                sourceId
                sourceType
              }
            }
          }
        `,
        variables: {
          offset: request.startRow,
          first: request.endRow! - request.startRow!,
          filter: filter,
          sort,
        },
        fetchPolicy: 'network-only',
        skip: !wallet_id,
      };
    };
  }

  return (
    <GraphGrid
      key="wallet-transaction-grid"
      className="w-full rounded-lg bg-white text-sm shadow"
      grandTotalRow="bottom"
      ref={gridRef}
      graphQuery={generateGraphQuery(walletId)}
      parseResponse={parseResponse}
      components={transactionAmountRenderer}
      paginationPageSize={20}
      columnDefs={[
        {
          headerName: '№',
          field: 'number',
          valueGetter: 'node.rowIndex + 1',
          valueFormatter: (params) => `${params.node?.rowIndex! + 1}. ${params.data.number}`,
          filter: false,
          pinned: 'left',
          headerClass: 'text-center text-black-2 font-bold',
          cellClass: 'justify-center',
        },
        {
          field: 'amount',
          type: ['number', 'money'],
          headerName: t`Transaction amount`,
          cellRenderer: transactionAmountRenderer,
          valueFormatter: ({ data }) => (data.typeCode == 'credit' ? -data.amount : data.amount),
          suppressMovable: true,
          suppressAutoSize: true,
          flex: 1,
          suppressSizeToFit: true,
          headerClass: 'text-center text-black-2 font-bold',
          cellClass: 'justify-start',
        },
        {
          field: 'balance',
          type: ['number', 'money'],
          headerName: t`Balance amount`,
          suppressMovable: true,
          suppressAutoSize: true,
          flex: 1,
          suppressSizeToFit: true,
          headerClass: 'text-center text-black-2 font-bold',
          cellClass: 'justify-start',
        },
        {
          field: 'sourceType',
          headerName: t`Transaction source`,
          cellRenderer: transactionSourceRenderer,
          suppressMovable: true,
          suppressAutoSize: true,
          flex: 1,
          suppressSizeToFit: true,
          filter: false,
          headerClass: 'text-center text-black-2 font-bold',
          cellClass: 'justify-start',
        },
        {
          field: 'transactionAt',
          headerName: t`Transaction at`,
          type: 'date',
          filter: false,
          suppressMovable: true,
          suppressAutoSize: true,
          flex: 1,
          suppressSizeToFit: true,
          headerClass: 'text-center text-black-2 font-bold',
        },
        {
          field: 'description',
          headerName: t`Description`,
          type: 'text',
          suppressMovable: true,
          suppressAutoSize: true,
          flex: 1,
          suppressSizeToFit: true,
          headerClass: 'text-center text-black-2 font-bold',
        },
        {
          field: 'createdAt',
          headerName: t`Created at`,
          type: 'date',
          filter: false,
          filterParams: {
            maxNumConditions: 1,
          },
          flex: 1,
          suppressMovable: true,
          suppressAutoSize: true,
          suppressSizeToFit: true,
          headerClass: 'text-center text-black-2 font-bold',
        },
      ]}
      getRowId={(row) => row.data.id}
      pagination={true}
      serverSideInitialRowCount={totalRowCount}
      blockLoadDebounceMillis={50}
      style={{}}
      domLayout="autoHeight"
    />
  );
};

export default WalletTransactionGrid;
