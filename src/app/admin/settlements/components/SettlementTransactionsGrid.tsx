'use client';

import React, { useState } from 'react';
import { gql } from '@apollo/client';
import { t } from '@lingui/core/macro';

import GraphGrid, { GraphQuery } from '@/components/ag-grid/GraphGrid';
import Link from '@/components/link';
import {
  Settlement,
  SettlementStatus,
  SortDirection,
  Transaction,
  TransactionWalletType,
  WalletTransactionFilter,
} from '@/gql/graphql';
import { formatGidToInt, formatMoney } from '@/utils/helper';
import { MerchantContext } from '@/utils/providers/MerchantProvider';

function generateGraphQuery(walletId: string, settlement: Settlement): GraphQuery {
  return (request, filter: WalletTransactionFilter, sort, columns) => {
    if (!sort || Object.keys(sort).length === 0) {
      sort = { field: 'createdAt', direction: SortDirection.Asc };
    }

    filter = {
      ...filter,
      walletId: { eq: formatGidToInt(walletId).toString() },
      walletType: { eq: TransactionWalletType.FiatWallet },
      sourceType: { eq: 'Loan::Modification' },
    };

    if (settlement.status === SettlementStatus.Pending) {
      filter = {
        ...filter,
        dueDate: { gteq: settlement.createdAt, lteq: settlement.settlementDate },
      };
    }

    if (settlement.status === SettlementStatus.Transferred) {
      filter = {
        ...filter,
        transactionAt: { eq: settlement.settlementDate },
      };
    }

    return {
      query: gql`
        query GetTransactionsByWalletId ($first: Int, $offset: Int, $filter: WalletTransactionFilter, $sort: SortFilter) {
          walletTransactions(first: $first, offset: $offset, filter: $filter, sort: $sort) {
            totalCount ${request.startRow! > 0 ? '@include(if: false)' : ''}
            nodes {
              id
              ${columns.join()}
              typeCode
              sourceType
              sourceId
            }
          }
        }
      `,
      variables: {
        offset: request.startRow,
        first: request.endRow! - request.startRow!,
        filter,
        sort,
      },
      fetchPolicy: 'network-only',
    };
  };
}

const transactionAmountRenderer = ({ data }: { data: Transaction }) => (
  <>
    {data.typeCode == 'debit' && <span className="text-success">{formatMoney(data.amount)}</span>}
    {data.typeCode == 'credit' && <span className="text-danger">{formatMoney(-data.amount!)}</span>}
  </>
);

const transactionSourceRenderer = ({ data }: { data: Transaction }) => (
  <>
    {(data.sourceType == 'LoanRegular' || data.sourceType == 'LoanLong') && (
      <Link className="text-primary" href={`/merchant-web/sales/details/${data.sourceId}`}>
        {t`Sales`}
      </Link>
    )}
    {data.sourceType == 'Loan::Modification' && (
      <Link className="text-primary" href={`/merchant-web/disputes/details/${data.sourceId}`}>
        {' '}
        {t`Amount modification`}
      </Link>
    )}

    {data.sourceType == 'Settlement' && (
      <Link className="text-primary" href={`/merchant-web/settlements/details/${data.sourceId}`}>
        {t`Sales transfer`}
      </Link>
    )}
  </>
);

export function SettlementTransactionsGrid({ walletId, settlement }: { walletId: string; settlement: Settlement }) {
  const gridRef = React.useRef<GraphGrid>(null);
  const [totalRowCount, setTotalRowCount] = useState<number>(1);
  const { merchant } = React.useContext(MerchantContext);

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const parseResponse = (d: any) => {
    const rows = d.data?.walletTransactions?.nodes;
    const total = d.data?.walletTransactions?.totalCount;
    setTotalRowCount(total);
    return { rows, total };
  };

  return (
    <>
      <GraphGrid
        className="w-full rounded-lg bg-white text-sm shadow"
        key={merchant?.id}
        ref={gridRef}
        graphQuery={generateGraphQuery(walletId, settlement)}
        parseResponse={parseResponse}
        components={transactionAmountRenderer}
        paginationPageSize={20}
        grandTotalRow="bottom"
        columnDefs={[
          {
            headerName: '№',
            field: 'number',
            valueGetter: 'node.rowIndex + 1',
            valueFormatter: (params) => `${params.node?.rowIndex! + 1}. ${params.data.number}`,
            filter: false,
            headerClass: 'text-black-2 font-bold',
            cellClass: 'justify-start ml-2',
          },
          {
            field: 'status',
            headerName: t`Status`,
            type: 'text',
            suppressMovable: true,
            suppressAutoSize: true,
            flex: 1,
            width: 150,
            suppressSizeToFit: true,
            headerClass: 'text-center text-black-2 font-bold',
            cellClass: 'justify-center',
            hide: true,
          },
          {
            field: 'amount',
            type: 'number',
            headerName: t`Transaction amount`,
            cellRenderer: transactionAmountRenderer,
            valueParser: ({ data }) => (data.typeCode == 'credit' ? -parseInt(data.amount) : parseInt(data.amount)),
            suppressMovable: true,
            suppressAutoSize: true,
            flex: 1,
            suppressSizeToFit: true,
            headerClass: 'text-center text-black-2 font-bold',
            cellClass: 'justify-start',
          },
          {
            field: 'dueDate',
            headerName: t`Due date`,
            type: 'date',
            filter: 'agDateColumnFilter',
            filterParams: {
              maxNumConditions: 1,
            },
            suppressMovable: true,
            suppressAutoSize: true,
            flex: 1,
            suppressSizeToFit: true,
            headerClass: 'text-center text-black-2 font-bold',
            hide: settlement.status !== SettlementStatus.Pending,
          },
          {
            field: 'transactionAt',
            headerName: t`Transaction at`,
            type: 'date',
            filter: 'agDateColumnFilter',
            filterParams: {
              maxNumConditions: 1,
            },
            suppressMovable: true,
            suppressAutoSize: true,
            flex: 1,
            suppressSizeToFit: true,
            headerClass: 'text-center text-black-2 font-bold',
            hide: settlement.status === SettlementStatus.Pending,
          },
          {
            field: 'sourceType',
            headerName: t`Transaction source`,
            cellRenderer: transactionSourceRenderer,
            suppressMovable: true,
            suppressAutoSize: true,
            flex: 1,
            suppressSizeToFit: true,
            headerClass: 'text-center text-black-2 font-bold',
            cellClass: 'justify-start',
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
        ]}
        pagination={true}
        serverSideInitialRowCount={totalRowCount}
        blockLoadDebounceMillis={50}
        style={{}}
        domLayout="autoHeight"
      />
    </>
  );
}
