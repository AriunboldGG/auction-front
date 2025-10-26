import React from 'react';
import { ICellRendererParams } from '@ag-grid-community/core';
import { gql } from '@apollo/client';
import { t } from '@lingui/core/macro';
import { Tag } from 'antd';

import GraphGrid, { GraphQuery } from '@/components/ag-grid/GraphGrid';
import { TransactionCategory, TransactionStatus, TransactionWalletType, WalletTransactionTypeCode } from '@/gql/graphql';
import { formatGidToInt } from '@/utils/helper';

function generateGraphQuery(): GraphQuery {
  return (request, filter, sort, columns) => {
    filter = {
      ...filter,
      walletType: { eq: TransactionWalletType.SpcWallet },
      sourceType: { eq: 'Loan::Loan' },
    };

    return {
      query: gql`
          query useWalletTransactionsQuery($first: Int, $offset: Int, $filter: WalletTransactionFilter, $sort: SortFilter) {
              walletTransactions(first: $first, offset: $offset, filter: $filter, sort: $sort) {
                  totalCount
                  nodes {
                      ${columns.join()}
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
    };
  };
}

export default function SpcLoanTransactionPage() {
  const renderTypeCode = ({ value }: ICellRendererParams) => {
    switch (value) {
      case WalletTransactionTypeCode.Credit:
        return <Tag color="red">{'Credit'.toUpperCase()}</Tag>;
      case WalletTransactionTypeCode.Debit:
        return <Tag color="green">{'Debit'.toUpperCase()}</Tag>;

      default:
        return <Tag>{t`Unknown`}</Tag>;
    }
  };

  const renderTransactionStatus = ({ value }: ICellRendererParams) => {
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
  return (
    <GraphGrid
      graphQuery={generateGraphQuery()}
      components={[renderTypeCode, renderTransactionStatus]}
      parseResponse={(d) => ({
        rows: d.data?.walletTransactions.nodes,
        total: d.data?.walletTransactions.totalCount,
      })}
      colState="spc_loan_transactions.all"
      rowHeight={40}
      pagination={true}
      columnDefs={[
        {
          headerName: 'ID',
          field: 'id',
          width: 100,
          valueFormatter: (params) => formatGidToInt(params.value).toString(),
        },
        // {
        //   headerName: t`Number`,
        //   field: 'number',
        //   cellStyle: { textAlign: 'center', color: 'black', fontWeight: 'bold', borderRight: '1px solid #f0f0f0' },
        //   sortable: true,
        // },
        // {
        //   headerName: t`Wallet name`,
        //   field: 'wallet.name',
        //   width: 300,
        //   graph: 'wallet {id name}',
        // },
        // {
        //   headerName: t`Currency`,
        //   field: 'wallet.currency',
        //   filter: false,
        //   graph: 'wallet {id currency}',
        // },
        // {
        //   headerName: t`Source type`,
        //   field: 'sourceType',
        // },
        {
          headerName: t`Loan ID`,
          field: 'sourceId',
          filter: false,
        },
        {
          headerName: t`Amount`,
          field: 'amount',
          type: ['number', 'money'],
          valueFormatter: (params) => {
            if (params.value != null) {
              // Format the number with commas and append " SPC"
              return `${new Intl.NumberFormat().format(params.value)} SPC`;
            }
            return '';
          },
          cellStyle: { textAlign: 'center', color: 'black', fontWeight: 'bold', borderRight: '1px solid #f0f0f0' },
        },
        // {
        //   headerName: t`User email`,
        //   field: 'wallet.id',
        //   graph: 'wallet {owner}',
        // },
        {
          headerName: t`Wallet ID`,
          field: 'wallet.id',
          filter: false,
          graph: 'wallet {id name}',
          valueFormatter: (params) => formatGidToInt(params.value).toString(),
        },
        {
          headerName: t`Available amount`,
          field: 'wallet.availableAmount',
          graph: 'wallet {id availableAmount}',
          type: ['number', 'money'],
          valueFormatter: (params) => {
            if (params.value != null) {
              return `${new Intl.NumberFormat().format(params.value)} SPC`;
            }
            return '';
          },
        },
        {
          headerName: t`Freeze amount`,
          field: 'wallet.freezeAmount',
          graph: 'wallet {id freezeAmount}',
          type: ['number', 'money'],
          valueFormatter: (params) => {
            if (params.value != null) {
              return `${new Intl.NumberFormat().format(params.value)} SPC`;
            }
            return '';
          },
        },
        {
          headerName: t`Wallet ID`,
          field: 'walletId',
          valueFormatter: (params) => formatGidToInt(params.value).toString(),
        },

        {
          headerName: t`Type`,
          field: 'typeCode',
          cellRenderer: renderTypeCode,
          filter: 'agSetColumnFilter',
          filterParams: {
            newRowsAction: 'keep',
            values: Object.keys(WalletTransactionTypeCode).map((value) => value.toLowerCase() as string),
          },
        },

        {
          headerName: t`Description`,
          field: 'description',
        },
        {
          headerName: t`Category`,
          field: 'category',
          filter: 'agSetColumnFilter',
          filterParams: {
            newRowsAction: 'keep',
            values: Object.keys(TransactionCategory).map((value) => value.toLowerCase() as string),
          },
          cellStyle: { textAlign: 'center', color: 'black', fontWeight: 'bold', borderRight: '1px solid #f0f0f0' },
          valueFormatter: (params) => (params.value ? params.value.toUpperCase() : ''),
          // filter: 'agSetColumnFilter',
          // filterParams: {
          //   newRowsAction: 'keep',
          //   values: Object.keys(WalletTransactionTypeCode).map((value) => value.toLowerCase() as string),
          // },
        },

        {
          headerName: t`SPC wallet balance`,
          field: 'balance',
          type: ['number', 'money'],
          valueFormatter: (params) => {
            if (params.value != null) {
              // Format the number with commas and append " SPC"
              return `${new Intl.NumberFormat().format(params.value)} SPC`;
            }
            return '';
          },
          cellStyle: { textAlign: 'center', color: 'black', fontWeight: 'bold', borderRight: '1px solid #f0f0f0' },
        },

        {
          headerName: t`Status`,
          cellRenderer: renderTransactionStatus,
          field: 'status',
          filter: 'agSetColumnFilter',
          filterParams: {
            newRowsAction: 'keep',
            values: Object.keys(TransactionStatus).map((value) => value.toLowerCase() as string),
          },
        },
        {
          headerName: t`Due date`,
          field: 'dueDate',
          // type: 'date',
          sort: 'desc',
          // cellStyle: { textAlign: 'center', color: 'green', fontWeight: 'bold', border: '1px solid green' },
        },

        // {
        //   headerName: t`Transaction at`,
        //   field: 'transactionAt',
        //   type: 'date',
        // },
        // {
        //   headerName: t`Created at`,
        //   field: 'createdAt',
        //   type: 'date',
        // },
        // { field: 'user.name', headerName: t`Username`, graph: 'user {id name}', filter: false },
      ]}
    />
  );
}
