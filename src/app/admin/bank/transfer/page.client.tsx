'use client';

import React, { useRef, useState } from 'react';
import { FaRotate } from 'react-icons/fa6';
import { ICellRendererParams } from '@ag-grid-community/core';
import { gql } from '@apollo/client';
import { t } from '@lingui/core/macro';
import { Button, Descriptions, Modal, notification, Tag, Tooltip } from 'antd';

import GraphGrid, { GraphQuery } from '@/components/ag-grid/GraphGrid';
import PageHeader from '@/components/template/common/PageHeader';
import { BankTransferStatus } from '@/gql/graphql';
import { useTransferResendMutation } from '@/gql/mutation/bank/transfer/resend.generated';
import { formatMoney } from '@/utils/helper';
import { truncateString } from '@/utils/helpers';

export default function Transfers() {
  const gridRef = useRef<GraphGrid>(null);
  const [resend, { loading }] = useTransferResendMutation();
  const [transfer, setTransfer] = useState<any>(null);
  const renderToolTip = (val: string, num: number) => (
    <Tooltip title={val}>
      <span>{truncateString(val, num)}</span>
    </Tooltip>
  );
  const renderStatus = (status: string) => {
    switch (status) {
      case BankTransferStatus.Failed:
        return <Tag color="red">{t`Failed`}</Tag>;
      case BankTransferStatus.Pending:
        return <Tag color="yellow">{t`Pending`}</Tag>;
      case BankTransferStatus.Sent:
        return <Tag color="green">{t`Sent`}</Tag>;
      case BankTransferStatus.Sending:
        return <Tag color="orange">{t`Sending`}</Tag>;
      default:
        return <Tag>{status}</Tag>;
    }
  };

  const renderActionButtons = ({ data }: ICellRendererParams) => <Button onClick={() => setTransfer(data)}>{t`Detail`}</Button>;
  return (
    <>
      <PageHeader
        title={t`Bank transfers`}
        rightSection={
          <div className="flex flex-row gap-2">
            <Button icon={<FaRotate />} onClick={() => gridRef.current?.api.refreshServerSide({ purge: true })} />
          </div>
        }
      />
      <GraphGrid
        ref={gridRef}
        graphQuery={generateGraphQuery}
        colState="bankTransfers"
        parseResponse={(d) => ({ rows: d.data?.bankTransfers?.nodes, total: d.data?.bankTransfers.totalCount })}
        rowHeight={30}
        pagination={false}
        columnDefs={[
          {
            field: 'id',
            headerName: t`ID`,
            type: 'id',
            hide: true,
          },
          {
            pinned: 'right',
            cellRenderer: (params) => renderActionButtons(params),
          },
          {
            field: 'number',
            headerName: t`Number`,
            type: 'text',
          },
          {
            field: 'status',
            headerName: t`Status`,
            type: 'text',
            cellRenderer: (params) => renderStatus(params.value),
            filter: 'agSetColumnFilter',
            filterParams: { newRowsAction: 'keep', values: Object.keys(BankTransferStatus).map((value) => value.toLowerCase()) },
          },
          {
            field: 'amount',
            headerName: t`Amount`,
            type: 'number',
            cellRenderer: (params) => formatMoney(params.value),
          },
          {
            field: 'accountName',
            headerName: t`Account name`,
            type: 'text',
          },
          {
            field: 'accountNumber',
            headerName: t`Account number`,
            type: 'text',
          },
          {
            field: 'description',
            headerName: t`Description`,
            type: 'text',
            cellRenderer: (params) => renderToolTip(params.value, 20),
          },
          {
            field: 'bankCode',
            headerName: t`Bank name`,
            type: 'text',
          },
          {
            field: 'cgw.transferAccount',
            headerName: t`CGW account`,
            graph: 'cgw {id transferAccount}',
            type: 'text',
          },
          {
            field: 'createdAt',
            headerName: t`Created at`,
            type: 'date',
            sort: 'desc',
          },
          {
            field: 'updatedAt',
            headerName: t`Updated at`,
            type: 'date',
          },
          { field: 'response', headerName: t`Response` },
        ]}
        getRowId={(row) => row.data.id}
        cellSelection
        serverSideInitialRowCount={1}
        blockLoadDebounceMillis={50}
        className="w-full"
      />
      {!!transfer && (
        <Modal
          open
          width={800}
          onCancel={() => setTransfer(null)}
          footer={
            <div className="flex flex-row justify-end gap-2">
              <Button onClick={() => setTransfer(null)}>{t`Cancel`}</Button>
              {(transfer?.status === BankTransferStatus.Failed || transfer?.status === BankTransferStatus.Pending) && (
                <Button
                  type="primary"
                  loading={loading}
                  onClick={() => {
                    resend({ variables: { input: { id: transfer?.id } } }).then(() => {
                      notification.success({ message: t`Transfer resent` });
                      gridRef.current?.api.refreshServerSide({ purge: true });
                    });
                  }}
                >
                  {t`Resend`}
                </Button>
              )}
            </div>
          }
        >
          <Descriptions title={t`Transfer detail`} bordered layout="horizontal">
            <Descriptions.Item span={24} label="amount">
              {formatMoney(transfer?.amount)}
            </Descriptions.Item>
            <Descriptions.Item span={24} label="CGW">
              {transfer?.cgw?.transferAccount}
            </Descriptions.Item>
            <Descriptions.Item span={24} label={t`Account`}>
              {transfer?.accountNumber}
            </Descriptions.Item>
            <Descriptions.Item span={24} label={t`Account name`}>
              {transfer?.accountName}
            </Descriptions.Item>
            <Descriptions.Item span={24} label={t`Status`}>
              {transfer?.status}
            </Descriptions.Item>
          </Descriptions>
        </Modal>
      )}
    </>
  );
}

const generateGraphQuery: GraphQuery = (request, filter, sort, columns) => ({
  query: gql`
    query GetTransfers ($first: Int, $offset: Int, $filter: BankTransferFilter, $sort: SortFilter) {
      bankTransfers (first: $first, offset: $offset, filter: $filter, sort: $sort) {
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
