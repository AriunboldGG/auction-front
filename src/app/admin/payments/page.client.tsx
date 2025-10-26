'use client';

import React, { useRef, useState } from 'react';
import { FaRotate } from 'react-icons/fa6';
import { ICellRendererParams } from '@ag-grid-community/core';
import { gql } from '@apollo/client';
import { t } from '@lingui/core/macro';
import { Button, Tag } from 'antd';

import { SeePaymentSourceBtn } from '@/app/[locale]/backoffice/loans/components/loanDetail';
import GraphGrid, { GraphQuery } from '@/components/ag-grid/GraphGrid';
import PaymentTargetChange from '@/components/data/payment/targetChangeModal';
import PageHeader from '@/components/template/common/PageHeader';
import { PaymentState } from '@/gql/graphql';
import { formatGidToInt } from '@/utils/helper';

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

export default function PaymentsClient() {
  const gridRef = useRef<GraphGrid>(null);

  const [paymentId, setPaymentId] = useState<string>('');

  const paymentButton = ({ data: payment }: ICellRendererParams) => (
    <Button type="primary" size="small" onClick={() => setPaymentId(payment.id)}>{t`Change target`}</Button>
  );

  return (
    <>
      <PageHeader
        title={t`Payments`}
        rightSection={<Button icon={<FaRotate />} onClick={() => gridRef.current?.api.refreshServerSide({ purge: true })} />}
      />
      <div className="flex flex-row gap-4">
        <div className="flex-1">
          <GraphGrid
            ref={gridRef}
            graphQuery={generateGraphQuery}
            autoSizeStrategy={{ type: 'fitCellContents' }}
            components={[renderStatus]}
            colState="payments_list.all"
            rowHeight={40}
            parseResponse={(d: any) => ({ rows: d.data?.paymentPayments?.nodes, total: d.data?.paymentPayments.totalCount })}
            columnDefs={[
              {
                headerName: t`Change target`,
                cellRenderer: paymentButton,
                filter: false,
                sortable: false,
                pinned: 'left',
                cellClass: 'fc',
              },
              {
                headerName: t`Check and capture`,
                cellRenderer: SeePaymentSourceBtn,
                field: 'id',
                filter: false,
                sortable: false,
              },
              {
                headerName: t`ID`,
                field: 'id',
                filter: false,
                width: 100,
                valueFormatter: (params) => formatGidToInt(params.value).toString(),
              },
              {
                field: 'number',
                headerName: t`Number`,
                pinned: 'left',
                cellClass: 'fc',
                cellStyle: { textAlign: 'center', color: 'black', borderRight: '1px solid #f0f0f0', fontWeight: 'bold' },
              },

              {
                field: 'amount',
                headerName: t`Amount`,
                type: 'money',
              },

              {
                field: 'targetType',
                headerName: t`TargetType`,
              },
              {
                field: 'targetId',
                headerName: t`Target ID`,
                valueGetter: (params) => {
                  const gid = params.data?.targetId;
                  if (typeof gid !== 'string' || gid.trim() === '') {
                    return null;
                  }
                  return formatGidToInt(gid);
                },
                valueFormatter: (params) => {
                  const gid = params.value;
                  if (!gid) {
                    return '';
                  }
                  return gid.toString();
                },
              },
              { field: 'method.name', headerName: t`Method`, graph: 'method {name}' },
              { field: 'methodFee', headerName: t`Method fee`, type: 'money' },
              { field: 'ownerType', headerName: t`Owner type` },
              {
                field: 'ownerId',
                headerName: t`Owner ID`,
                valueFormatter: (params) => {
                  const gid = params.value;
                  if (typeof gid !== 'string' || gid.trim() === '') {
                    return '';
                  }
                  return formatGidToInt(gid).toString();
                },
                // valueFormatter: (params) => (params.value !== '' ? formatGidToInt(params.value).toString() : ''),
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
                sortingOrder: ['desc', null],
                sortable: true,
                sort: 'desc',
                type: 'date',
              },
            ]}
            getRowId={(row) => row.data.id}
            cellSelection
            pagination={true}
            // serverSideInitialRowCount={1}
            // blockLoadDebounceMillis={50}
          />
        </div>
      </div>
      {paymentId && <PaymentTargetChange id={paymentId} close={() => setPaymentId('')} />}
    </>
  );
}

const generateGraphQuery: GraphQuery = (request, filter, sort, columns) => ({
  query: gql`
    query GetPayments ($first: Int, $offset: Int, $filter: PaymentPaymentFilter, $sort: SortFilter) {
      paymentPayments (first: $first, offset: $offset, filter: $filter, sort: $sort) {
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
    sort: sort,
  },
  fetchPolicy: 'network-only',
});
