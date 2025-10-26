'use client';

import React from 'react';
import { IoEllipsisVertical } from 'react-icons/io5';
import { ICellRendererParams } from '@ag-grid-community/core';
import { gql } from '@apollo/client';
import { t } from '@lingui/core/macro';
import { Button, Dropdown } from 'antd';

import { cellRenderLoanStatus } from '@/app/[locale]/backoffice/loans/components/cellRenderer';
import GraphGrid, { GraphQuery } from '@/components/ag-grid/GraphGrid';
import PageHeader from '@/components/template/common/PageHeader';
import { InvoiceStatus } from '@/gql/graphql';

import ChangeAmount from './components/changeAmount';

export default function LoanRequest() {
  const [changeAmountModal, setChangeAmountModal] = React.useState(false);
  const [currentLoan, setCurrentLoan] = React.useState<ICellRendererParams['data']>(null);
  const gridRef = React.useRef<GraphGrid>(null);

  const renderPinnedColumn = ({ data }: ICellRendererParams) => (
    <div className="flex flex-row items-center gap-2">
      <Dropdown
        menu={{
          items: [
            {
              label: (
                <span
                  className=""
                  onClick={() => {
                    setChangeAmountModal(true);
                    setCurrentLoan(data);
                  }}
                >
                  {t`Change amount`}
                </span>
              ),
              key: 0,
            },
            {
              label: <span className="">{t`Change cash amount`}</span>,
              key: 1,
            },
            {
              label: <span className="">{t`Pay`}</span>,
              key: 2,
            },
            {
              label: <span className="">{t`Pay by SPC token`}</span>,
              key: 3,
            },
            {
              label: <span className="">{t`Change credit rating`}</span>,
              key: 5,
            },
            {
              label: <span className="text-danger">{t`Reject`}</span>,
              key: 4,
            },
          ],
        }}
        trigger={['click']}
      >
        <Button type="text">
          <IoEllipsisVertical />
        </Button>
      </Dropdown>
      <span className="cursor-pointer text-primary">{data.number}</span>
    </div>
  );

  const onClickExport = () => {
    gridRef.current!.api.exportDataAsExcel({
      fileName: 'storepay-invoices.xlsx',
      sheetName: 'StorePay',
    });
  };

  return (
    <>
      <PageHeader title={t`Invoices`} rightSection={<Button onClick={() => onClickExport()}>{t`Download excel`}</Button>} />
      <GraphGrid
        ref={gridRef}
        graphQuery={generateGraphQuery}
        parseResponse={(d) => ({
          rows: d.data?.invoices?.nodes,
          total: d.data?.invoices.totalCount,
        })}
        columnDefs={[
          { field: 'number', type: 'id', pinned: 'left', width: 200, cellRenderer: renderPinnedColumn },
          { field: 'loan.number', graph: 'loan {id, number}', headerName: t`Loan` },
          { field: 'user.firstName', graph: 'user {id, firstName}', headerName: t`User firstname` },
          { field: 'store.name', graph: 'store {name}', headerName: t`Store` },
          { field: 'merchant.name', graph: 'merchant {name}', headerName: t`Merchant` },
          { field: 'amount', type: ['number', 'money'], headerName: t`Total amount` },
          { field: 'percentage', type: ['number'], headerName: t`Percentage` },
          {
            field: 'status',
            type: 'text',
            headerName: t`Status`,
            cellRenderer: cellRenderLoanStatus,
            filter: 'agSetColumnFilter',
            filterParams: {
              newRowsAction: 'keep',
              values: Object.keys(InvoiceStatus).map((key) => key.toLocaleLowerCase()),
            },
          },
          { field: 'payDate', type: 'date', headerName: t`Pay date` },
          { field: 'createdAt', type: 'date', headerName: t`Created at` },
          { field: 'updatedAt', type: 'date', headerName: t`Updated at` },
        ]}
        getRowId={(row) => row.data.id}
        cellSelection
        serverSideInitialRowCount={1}
        blockLoadDebounceMillis={50}
        className="w-full"
      />
      <ChangeAmount close={() => setChangeAmountModal(false)} data={currentLoan} visible={changeAmountModal} />
    </>
  );
}

const generateGraphQuery: GraphQuery = (request, filter, sort, columns) => ({
  query: gql`
    query GetInvoices ($first: Int, $offset: Int, $filter: InvoiceFilter) {
      invoices (first: $first, offset: $offset, filter: $filter) {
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
    filter: filter,
    sort,
  },
  fetchPolicy: 'network-only',
});
