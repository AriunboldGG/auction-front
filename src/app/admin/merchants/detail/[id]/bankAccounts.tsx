'use client';
import React, { useRef, useState } from 'react';
import { FaRotate } from 'react-icons/fa6';
import { ICellRendererParams } from '@ag-grid-community/core';
import { gql } from '@apollo/client';
import { t } from '@lingui/core/macro';
import { Button, notification, Popconfirm, Tag } from 'antd';

import GraphGrid, { GraphQuery } from '@/components/ag-grid/GraphGrid';
import BankAccountAddForm from '@/components/form/bankAccountAddForm';
import Panel from '@/components/template/common/Panel';
import { useBankAccountDestroyMutation } from '@/gql/mutation/bankAccount/destroy.generated';
import { useBankAccountMakeDefaultMutation } from '@/gql/mutation/bankAccount/makeDefault.generated';

export default function BankAccounts({ merchantId }: { merchantId: string }) {
  const [addModal, setAddModal] = useState(false);
  const gridRef = useRef<GraphGrid>(null);
  const [makeDefault] = useBankAccountMakeDefaultMutation();
  const [destroy] = useBankAccountDestroyMutation();

  const renderBankAccount = ({ value }: ICellRendererParams) => <Tag color="geekblue-inverse">{value}</Tag>;
  const renderButton = ({ data }: ICellRendererParams) => (
    <div className="flex flex-row gap-2 px-2">
      <Popconfirm
        title={t`Delete`}
        description={t`Are you sure?`}
        onConfirm={() => {
          destroy({ variables: { id: data?.id } }).then(() => {
            notification.success({ message: t`Destroyed` });
          });
        }}
        okText={t`Yes`}
        cancelText={t`No`}
      >
        <Button size="small" danger>{t`Delete`}</Button>
      </Popconfirm>
      {!data?.isDefault && (
        <Button
          size="small"
          onClick={() =>
            makeDefault({ variables: { id: data?.id } }).then(() => {
              notification.success({ message: t`Success` });
            })
          }
        >{t`Make default`}</Button>
      )}
    </div>
  );

  const renderBoolean = ({ value }: ICellRendererParams) =>
    value ? <Tag color="#28b463">{t`Yes`}</Tag> : <Tag color="#e74c3c">{t`No`}</Tag>;

  return (
    <>
      <Panel
        title={t`Bank Accounts`}
        hasHeader
        hasBodyPadding={false}
        headerRight={
          <div className="flex flex-row gap-3">
            <Button onClick={() => gridRef.current!.api.refreshServerSide({ purge: true })}>
              <FaRotate />
            </Button>
            <Button type="primary" onClick={() => setAddModal(true)}>{t`Add account`}</Button>
          </div>
        }
      >
        <GraphGrid
          ref={gridRef}
          graphQuery={generateGraphQuery(merchantId)}
          parseResponse={(d) => ({
            rows: d.data?.merchant?.bankAccounts?.nodes,
            total: d.data?.merchant?.bankAccounts.totalCount,
          })}
          pagination={false}
          colState="merchant_bank_accounts.all"
          rowHeight={40}
          columnDefs={[
            {
              headerName: 'No',
              valueGetter: 'node.rowIndex + 1',
              width: 80,
              filter: false,
            },
            {
              field: 'id',
              hide: true,
            },
            {
              pinned: 'right',
              width: 220,
              filter: false,
              sortable: false,
              cellRenderer: (data) => renderButton(data),
            },
            {
              field: 'bank.name',
              headerName: t`bank name`,
              flex: 1,
              graph: 'bank {name}',
              cellStyle: { fontWeight: 'bold' },
              cellRenderer: renderBankAccount,
            },
            {
              field: 'name',
              headerName: t`Bank account name`,
              flex: 1,
              cellStyle: { fontWeight: 'bold' },
            },
            {
              field: 'number',
              headerName: t`Bank account number`,
              flex: 1,
            },

            {
              field: 'isConfirm',
              headerName: t`isConfirm`,
              flex: 1,
              cellRenderer: renderBoolean,
            },
            {
              field: 'isDefault',
              headerName: t`isDefault`,
              flex: 1,
              cellRenderer: renderBoolean,
            },
            {
              field: 'isActive',
              headerName: t`isActive`,
              flex: 1,
              cellRenderer: renderBoolean,
            },
            // {
            //   field: 'currency',
            //   headerName: t`currency`,
            //   flex: 1,
            // },
          ]}
          getRowId={(row) => row.data.id}
          cellSelection
          serverSideInitialRowCount={1}
          blockLoadDebounceMillis={50}
        />
      </Panel>
      {addModal && (
        <BankAccountAddForm
          ownerId={merchantId}
          close={() => {
            setAddModal(false);
            gridRef.current!.api.refreshServerSide({ purge: true });
          }}
        />
      )}
    </>
  );
}

function generateGraphQuery(merchantId: string): GraphQuery {
  return (request, filter, sort, columns) => ({
    query: gql`
      query MerchantBankAccounts($first: Int, $offset: Int, $filter: AccountFilter, $sort: SortFilter) {
        merchant: node(id: "${merchantId}") {
          id
          ...on Merchant {
            bankAccounts(first: $first, offset: $offset, filter: $filter, sort: $sort) {
              totalCount
              nodes {
                id
                name
                number
                bank { id name }
                isConfirm
                isDefault
                isActive
                position
                currency
              }
            }
          }
        }
      }
    `,
    variables: {
      request,
      filter,
      sort,
      columns,
    },
    fetchPolicy: 'network-only',
  });
}
