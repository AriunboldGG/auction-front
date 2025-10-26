'use client';

import React, { useRef, useState } from 'react';
import { FaRotate } from 'react-icons/fa6';
import { SelectionChangedEvent } from '@ag-grid-community/core';
import { gql } from '@apollo/client';
import { t } from '@lingui/core/macro';
import { Button, Dropdown } from 'antd';
import { ChartLineIcon, DownloadIcon, EllipsisVertical, SquareCheck } from 'lucide-react';

import { renderTransactionStatus, renderTypeCode } from '@/app/[locale]/backoffice/clients/components/cellRenderer';
import GraphGrid, { GraphQuery } from '@/components/ag-grid/GraphGrid';
import FormBuilderModal from '@/components/form/FormBuilderModal';
import { SortDirection, TransactionStatus, WalletTransactionTypeCode } from '@/gql/graphql';
import { useAuthorizeWalletWithdrawMutation } from '@/gql/mutation/settlement/authorizeWalletWithdraw.generated';

export default function Settlements() {
  const gridRef = useRef<GraphGrid>(null);
  const [selectedItems, setSelectedItems] = useState<string[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const clearSelection = () => gridRef?.current?.api?.deselectAll();
  const selectAll = () => gridRef?.current?.api?.forEachNode((node) => node.setSelected(true));

  const [authorizeWithdraw, { loading }] = useAuthorizeWalletWithdrawMutation();

  return (
    <>
      <div className="mb-7.5 mt-1.5 flex items-center justify-between">
        <div className="flex items-center">
          <ChartLineIcon size={28} className="mr-5 h-8 w-8 rounded-md bg-primary p-1 text-white" />
          <h3 className="text-lg font-bold text-black">{t`Settlement reports`}</h3>
        </div>
        <div className="flex items-center gap-3">
          <Dropdown.Button
            icon={<EllipsisVertical />}
            size="large"
            type="primary"
            loading={loading}
            onClick={selectedItems.length > 0 ? clearSelection : selectAll}
            menu={{
              items: [
                {
                  label: t`Transfer`,
                  key: 'transfer',
                  icon: <SquareCheck />,
                  onClick: () => setIsModalOpen(true),
                  disabled: selectedItems.length === 0,
                },
                {
                  label: t`Export`,
                  key: 'new',
                  icon: <DownloadIcon />,
                  onClick: () =>
                    gridRef.current?.api.exportDataAsExcel({
                      fileName: 'storepay_settlements_report.xlsx',
                      sheetName: 'StorePay_settlements',
                    }),
                },
              ],
            }}
          >
            {selectedItems.length > 0 ? t`Clear (${selectedItems.length}) selection` : t`Select all`}
          </Dropdown.Button>
          <Button size="large" onClick={() => gridRef.current?.api.refreshServerSide({ purge: true })}>
            <FaRotate />
          </Button>
        </div>
      </div>
      <GraphGrid
        ref={gridRef}
        graphQuery={generateGraphQuery()}
        rowHeight={35}
        parseResponse={(d) => ({ rows: d.data?.walletSettlements?.nodes, total: d.data?.walletSettlements?.totalCount })}
        onSelectionChanged={({ api }: SelectionChangedEvent) => setSelectedItems(api.getSelectedRows().map((row) => row.id))}
        colState="settlement.withdraws"
        pagination={false}
        rowSelection={{
          mode: 'multiRow',
          enableClickSelection: false,
          checkboxes: true,
          headerCheckbox: true,
          isRowSelectable: ({ data }) => data?.status != 'authorized',
          selectAll: 'all',
        }}
        columnDefs={[
          {
            headerName: t`ID`,
            field: 'id',
            width: 100,
            type: 'id',
            cellRendererParams: { link: ({ id }) => `/backoffice/settlements/details/${id}` },
            cellStyle: { textAlign: 'center', color: 'blue', fontWeight: 'bold' },
          },
          { headerName: t`Wallet name`, field: 'wallet.name', width: 300, graph: 'wallet {id name, currency}' },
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
        noRowsOverlayComponent={noRowsOverlayComponent}
      />
      {selectedItems.length > 0 && isModalOpen && (
        <FormBuilderModal
          toggle={() => setIsModalOpen(false)}
          header="title"
          loading={loading}
          onSubmit={() => {
            const api = gridRef.current?.api;
            if (!api) return;
            authorizeWithdraw({ variables: { ids: selectedItems } }).then(() => setIsModalOpen(false));
          }}
          items={[
            {
              name: 'password',
              label: 'Password',
              autoComplete: 'off',
              rules: [
                { required: true },
                {
                  validator(_: never, value: string) {
                    // TODO: replace with actual password validation
                    if (value == 'strongpassword') return Promise.resolve();
                    return Promise.reject(new Error(t`Invalid password`));
                  },
                },
              ],
            },
          ]}
        />
      )}
    </>
  );
}

// function getAllSelectedNodes(api: GraphGrid['api']) {
//   const selectionState = api.getServerSideSelectionState() as IServerSideSelectionState;
//   return selectionState.selectAll ? api.getSelectedNodes().map((node) => node.isSelected()) : api.getSelectedNodes();
// }

const noRowsOverlayComponent = () => <div className="flex items-center justify-center">{t`No data`}</div>;

function generateGraphQuery(): GraphQuery {
  return (request, filter, sort, columns) => {
    if (!sort || Object.keys(sort).length === 0) {
      sort = { field: 'createdAt', direction: SortDirection.Desc };
    }

    return {
      query: gql`
        query GetSettlements($first: Int, $offset: Int, $filter: WalletTransactionFilter, $sort: SortFilter) {
          walletSettlements(first: $first, offset: $offset, filter: $filter, sort: $sort) {
            totalCount
            __typename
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
        filter: { ...filter, category: { eq: 'withdraw' }, sourceType: { eq: 'Bank::Account' } },
        sort,
      },
      fetchPolicy: 'network-only',
    };
  };
}
