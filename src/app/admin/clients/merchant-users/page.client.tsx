'use client';

import React from 'react';
import { ICellRendererParams } from '@ag-grid-community/core';
import { gql } from '@apollo/client';
import { t } from '@lingui/core/macro';
import { Tag } from 'antd';

import GraphGrid, { GraphQuery } from '@/components/ag-grid/GraphGrid';
import PageHeader from '@/components/template/common/PageHeader';
import { MerchantUserRole, MerchantUserStatus } from '@/gql/graphql';

export default function UserList() {
  const renderStatus = ({ value }: ICellRendererParams) =>
    value === 'active' ? <Tag color="green">{t`Active`}</Tag> : <Tag color="red">{t`Inactive`}</Tag>;

  // const renderRole = ({ value }: ICellRendererParams) => <Tag color="blue">{value.toUpperCase()}</Tag>;
  const renderRole = ({ value }: ICellRendererParams) => {
    switch (value) {
      case MerchantUserRole.MerchantManager:
        return <Tag color="geekblue">{t`Merchant Manager`.toUpperCase()}</Tag>;
      case MerchantUserRole.StoreManager:
        return <Tag color="#f50">{t`Store Manager`.toUpperCase()}</Tag>;
      case MerchantUserRole.StoreSeller:
        return <Tag color="#108ee9">{t`Store Seller`.toUpperCase()}</Tag>;
      default:
        return <Tag>{t`Unknown`}</Tag>;
    }
  };

  return (
    <>
      <PageHeader title={t`Merchant users`} />
      <GraphGrid
        graphQuery={generateGraphQuery}
        colState="merchant_users.all"
        rowHeight={40}
        parseResponse={(d) => ({
          rows: d.data?.merchantUsers?.nodes,
          total: d.data?.merchantUsers.totalCount,
        })}
        components={[renderStatus, renderRole]}
        pagination={false}
        columnDefs={[
          {
            headerName: 'No',
            valueGetter: 'node.rowIndex + 1',
            filter: false,
            width: 80,
          },
          {
            field: 'id',
            headerName: t`ID`,
            type: 'id',
            hide: true,
          },
          {
            field: 'user.username',
            headerName: t`Username`,
            type: 'text',
            graph: 'user {username}',
            flex: 1,
            cellStyle: { textAlign: 'center', color: 'black', fontWeight: 'bold', borderRight: '1px solid #f0f0f0' },
          },
          {
            field: 'user.firstName',
            headerName: t`First name`,
            type: 'text',
            graph: 'user {firstName}',
            flex: 1,
            hide: true,
          },
          {
            field: 'user.lastName',
            headerName: t`Last name`,
            type: 'text',
            graph: 'user {lastName}',
            flex: 1,
            hide: true,
          },
          {
            field: 'role',
            headerName: t`Role`,
            type: 'text',
            flex: 1,
            filter: 'agSetColumnFilter',
            cellRenderer: renderRole,
            filterParams: {
              newRowsAction: 'keep',
              values: Object.values(MerchantUserRole).map((value) => value.toLocaleLowerCase()),
            },
          },
          {
            field: 'merchant.name',
            headerName: t`Merchant`,
            type: 'text',
            graph: 'merchant {name}',
            flex: 1,
          },
          {
            field: 'store.name',
            headerName: t`Store`,
            type: 'text',
            graph: 'store {name}',
            flex: 1,
          },
          {
            field: 'status',
            headerName: t`Status`,
            type: 'text',
            cellRenderer: renderStatus,
            flex: 1,
            filter: 'agSetColumnFilter',
            filterParams: {
              newRowsAction: 'keep',
              values: Object.values(MerchantUserStatus).map((value) => value.toLocaleLowerCase()),
            },
          },
          {
            field: 'createdAt',
            headerName: t`Created at`,
            type: 'date',
          },
        ]}
        paginationPageSizeSelector={false}
        getRowId={(row) => row.data.id}
        cellSelection
        serverSideInitialRowCount={1}
        blockLoadDebounceMillis={50}
        className="w-full"
      />
    </>
  );
}

const generateGraphQuery: GraphQuery = (request, filter, sort, columns) => ({
  query: gql`
    query GetMerchantUsers ($first: Int, $offset: Int, $filter: MerchantUserFilter) {
      merchantUsers (first: $first, offset: $offset, filter: $filter) {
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
