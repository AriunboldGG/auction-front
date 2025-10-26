'use client';

import React, { useEffect, useRef, useState } from 'react';
import { FaRotate } from 'react-icons/fa6';
import { ICellRendererParams } from '@ag-grid-community/core';
import { gql } from '@apollo/client';
import { t } from '@lingui/core/macro';
import { Button, Form, Input, Modal, notification, Select, Tag } from 'antd';

import GraphGrid, { GraphQuery } from '@/components/ag-grid/GraphGrid';
import TargetChangeModal from '@/components/data/bank/transaction/targetChangeModal';
import PageHeader from '@/components/template/common/PageHeader';
import { useCaptureByCustomDescriptionMutation } from '@/gql/mutation/bank/transaction/capture_by_custom_description.generated';
import { useCgwsQuery } from '@/gql/query/bank/cgw/cgws.generated';
import { formatGidToInt, formatMoney } from '@/utils/helper';
import { required } from '@/utils/rules';

export default function Transactions() {
  // eslint-disable-next-line  @typescript-eslint/no-explicit-any
  const [transaction, setTransaction] = useState<any>(null);
  const gridRef = useRef<GraphGrid>(null);
  const { data: cgwData, loading: cgwFetching } = useCgwsQuery();
  const [cgwAccount, setCgwAccount] = useState('');
  const [transactionId, setTransactionId] = useState<string>('');

  const renderAmount = (val: number) =>
    val > 0 ? <Tag color="green">{formatMoney(val)}</Tag> : <Tag color="red">{formatMoney(val)}</Tag>;

  const renderRecognized = ({ data }: ICellRendererParams) =>
    data?.isCaptured === true ? (
      <Tag onClick={() => setTransaction(data)} color="green">{t`Captured`}</Tag>
    ) : (
      <Tag color="red" onClick={() => setTransaction(data)}>{t`Not captured`}</Tag>
    );

  useEffect(() => {
    if (gridRef.current && typeof gridRef.current?.api.setFilterModel === 'function') {
      gridRef.current?.api
        .setColumnFilterModel('account', {
          filterType: 'text',
          type: 'equals',
          filter: cgwAccount || '',
        })
        .then(() => gridRef.current?.api.onFilterChanged());
    }
  }, [cgwAccount]);

  const transactionButton = ({ data: transaction1 }: ICellRendererParams) => (
    <Button onClick={() => setTransactionId(transaction1.id)}>{t`Change target`}</Button>
  );

  return (
    <>
      <PageHeader
        title={t`Bank transactions`}
        rightSection={
          <div className="flex flex-row gap-2">
            <Select className="w-[300px]" value={cgwAccount} onChange={(val) => setCgwAccount(val)} loading={cgwFetching}>
              <Select.Option value="">{t`All`}</Select.Option>
              {cgwData?.cgws.nodes.map((cgw) => (
                <Select.Option key={cgw.id} value={cgw.transferAccount}>
                  {cgw.name} - {cgw.transferAccount}
                </Select.Option>
              ))}
            </Select>
            <Button icon={<FaRotate />} onClick={() => gridRef.current?.api.refreshServerSide({ purge: true })} />
          </div>
        }
      />
      <GraphGrid
        ref={gridRef}
        graphQuery={generateGraphQuery}
        colState="bank_transactions.all"
        rowHeight={40}
        parseResponse={(d) => ({ rows: d.data?.bankTransactions?.nodes, total: d.data?.bankTransactions.totalCount })}
        columnDefs={[
          {
            field: 'id',
            headerName: t`ID`,
            type: 'id',
            hide: true,
          },
          {
            field: 'account',
            headerName: t`Account`,
            type: 'text',
          },
          {
            field: 'amount',
            headerName: t`Amount`,
            type: 'number',
            cellRenderer: (params) => renderAmount(params.value),
          },
          {
            field: 'isCaptured',
            headerName: t`Recognized ?`,
            type: 'boolean',
            sortable: false,
            cellRenderer: renderRecognized,
          },
          {
            field: 'description',
            headerName: t`Description`,
            type: 'text',
          },
          {
            field: 'customDescription',
            headerName: t`Custom description`,
            type: 'text',
          },
          {
            field: 'ref',
            headerName: t`Ref`,
            type: 'text',
          },
          {
            field: 'transactionDate',
            headerName: t`Transaction date`,
            type: 'date',
            sortingOrder: ['desc', null],
            sortable: true,
            sort: 'desc',
          },
          {
            field: 'customerName',
            headerName: t`Customer name`,
            type: 'text',
          },
          {
            field: 'customerAccount',
            headerName: t`Customer account`,
            type: 'text',
          },
          {
            field: 'customerBank',
            headerName: t`Customer bank`,
            type: 'text',
          },
          {
            field: 'targetType',
            sortable: false,
            filter: false,
          },
          {
            field: 'targetId',
            sortable: false,
            filter: false,
            valueFormatter: (params) => (params.value ? formatGidToInt(params.value).toString() : ''),
          },
          {
            headerName: 'Action',
            sortable: false,
            filter: false,
            cellRenderer: transactionButton,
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
      {transactionId && <TargetChangeModal id={transactionId} close={() => setTransactionId('')} />}
      {!!transaction && (
        <TransactionForm
          transaction={transaction}
          onCancel={() => setTransaction(null)}
          refresh={() => gridRef.current?.api.refreshServerSide({ purge: true })}
        />
      )}
    </>
  );
}

const generateGraphQuery: GraphQuery = (request, filter, sort, columns) => ({
  query: gql`
    query GetTransactions ($first: Int, $offset: Int, $filter: BankTransactionFilter, $sort: SortFilter) {
      bankTransactions (first: $first, offset: $offset, filter: $filter, sort: $sort) {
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
    sort: sort,
  },
  fetchPolicy: 'network-only',
});

type Props = {
  // eslint-disable-next-line  @typescript-eslint/no-explicit-any
  transaction: any;
  onCancel: () => void;
  refresh: () => void;
};

function TransactionForm({ transaction, onCancel, refresh }: Props) {
  const [form] = Form.useForm();
  const [capture, { loading }] = useCaptureByCustomDescriptionMutation();
  return (
    <Modal
      title={t`Unrecognized transaction`}
      okButtonProps={{ loading: loading }}
      onCancel={onCancel}
      open
      onOk={() => {
        form.submit();
      }}
    >
      <Form
        form={form}
        initialValues={transaction}
        layout="vertical"
        onFinish={(variables) => {
          capture({ variables: { input: variables } }).then(() => {
            notification.open({ message: t`Transaction captured`, type: 'success' });
            onCancel();
            refresh();
          });
        }}
        disabled={loading}
      >
        <Form.Item name="id" hidden>
          <Input />
        </Form.Item>

        <p className="mb-2">
          <b>{t`Amount`}: </b>
          {formatMoney(transaction.amount)}
        </p>

        <p className="mb-4">
          <b>{t`Is captured?`}: </b>
          {transaction.isCaptured ? t`Yes` : t`No`}
        </p>

        <Form.Item name="customDescription" rules={[required]}>
          <Input placeholder={t`Custom description here`} />
        </Form.Item>
      </Form>
    </Modal>
  );
}
