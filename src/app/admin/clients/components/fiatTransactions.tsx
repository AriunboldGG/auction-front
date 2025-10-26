import React, { useRef } from 'react';
import { FaRotate } from 'react-icons/fa6';
import { ICellRendererParams } from '@ag-grid-community/core';
import { gql } from '@apollo/client';
import { t } from '@lingui/core/macro';
import { Button, Form, Input, Modal, notification, Select, Tag } from 'antd';

import GraphGrid, { GraphQuery } from '@/components/ag-grid/GraphGrid';
import { TransactionStatus } from '@/generated/graphql';
import { useWalletTransactionChangeMutation } from '@/gql/mutation/wallet/fiat/changeWalletTransaction.generated';

type Props = {
  id: string;
  reload: () => void;
};
export default function UserFiatTransactions({ id, reload }: Props) {
  const gridRef = useRef<GraphGrid>(null);
  const [tId, setTid] = React.useState('');

  const renderButtons = ({ data }: ICellRendererParams) => (
    <Button size="small" onClick={() => setTid(data.id)}>{t`Change`}</Button>
  );

  const renderStatus = ({ value }: ICellRendererParams) => {
    switch (value) {
      case TransactionStatus.Rejected:
        return <Tag color="red">{t`Rejected`}</Tag>;
      case TransactionStatus.Pending:
        return <Tag color="warning">{t`Pending`}</Tag>;
      case TransactionStatus.Authorized:
        return <Tag color="green">{t`Authorized`}</Tag>;
      default:
        return <Tag>{value}</Tag>;
    }
  };

  return (
    <>
      <Button
        icon={<FaRotate />}
        onClick={() => gridRef.current?.api.refreshServerSide({ purge: true })}
        className="right-0 mb-4"
      />
      <GraphGrid
        ref={gridRef}
        graphQuery={generateGraphQuery(id)}
        rowHeight={40}
        parseResponse={(d) => ({ rows: d.data?.walletTransactions?.nodes, total: d.data?.walletTransactions.totalCount })}
        columnDefs={[
          {
            field: 'id',
            headerName: t`ID`,
            type: 'id',
            hide: true,
          },
          {
            pinned: 'left',
            field: 'id',
            cellRenderer: renderButtons,
            width: 120,
          },
          {
            field: 'number',
            headerName: t`Number`,
          },
          {
            field: 'typeCode',
            headerName: t`Type`,
          },
          {
            field: 'description',
            headerName: t`Description`,
          },
          {
            field: 'amount',
            headerName: t`Amount`,
            type: 'money',
          },
          {
            field: 'balance',
            headerName: t`Wallet balance`,
            type: 'money',
          },
          {
            field: 'status',
            headerName: t`Status`,
            cellRenderer: renderStatus,
          },
          {
            field: 'dueDate',
            headerName: t`Due date`,
          },
          {
            field: 'createdAt',
            headerName: t`Created at`,
          },
        ]}
        getRowId={(row) => row.data.id}
        cellSelection
        serverSideInitialRowCount={1}
        blockLoadDebounceMillis={50}
        pagination={true}
        paginationPageSize={20}
        className="w-full"
      />
      {tId && (
        <RejectButton
          id={tId}
          reload={reload}
          close={() => {
            setTid('');
            gridRef.current?.api.refreshServerSide({ purge: true });
          }}
        />
      )}
    </>
  );
}

function generateGraphQuery(id: string): GraphQuery {
  return (request, filter, sort, columns) => {
    let modifiedFilter = filter;
    if (id) {
      modifiedFilter = { ...filter, walletId: { eq: id } };
    }
    return {
      query: gql`
                query GetUserFiatTransactions ($first: Int, $offset: Int, $filter: WalletTransactionFilter, $sort: SortFilter) {
                    walletTransactions (first: $first, offset: $offset, filter: $filter, sort: $sort) {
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
        filter: modifiedFilter,
        sort,
      },
      fetchPolicy: 'network-only',
    };
  };
}

function RejectButton({ id, close, reload }: { id: string; close: () => void; reload: () => void }) {
  const [change, { loading }] = useWalletTransactionChangeMutation();
  const [form] = Form.useForm();
  return (
    <Modal open onOk={form.submit} okText={t`Reject`} cancelText={t`Cancel`} okButtonProps={{ loading }} onCancel={close}>
      <Form
        initialValues={{ id: id, message: '' }}
        layout="vertical"
        form={form}
        onFinish={(values) => {
          change({ variables: { input: { id, ...values } } }).then(() => {
            notification.success({ message: t`Transaction rejected` });
            close();
            reload();
          });
        }}
      >
        <Form.Item name="status" label={t`Status`} rules={[{ required: true }]}>
          <Select>
            <Select.Option value={TransactionStatus.Pending}>{t`Pending`}</Select.Option>
            <Select.Option value={TransactionStatus.Rejected}>{t`Rejected`}</Select.Option>
            <Select.Option value={TransactionStatus.Authorized}>{t`Authorized`}</Select.Option>
          </Select>
        </Form.Item>
        <Form.Item name="message" label={t`Description`} rules={[{ required: true }]}>
          <Input.TextArea rows={5} />
        </Form.Item>
      </Form>
    </Modal>
  );
}
