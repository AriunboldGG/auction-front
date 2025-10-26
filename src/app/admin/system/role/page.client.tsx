'use client';

import React, { useRef, useState } from 'react';
import { ICellRendererParams } from '@ag-grid-community/core';
import { gql } from '@apollo/client';
import { t } from '@lingui/core/macro';
import { Button, message, Popconfirm } from 'antd';

import GraphGrid, { GraphQuery } from '@/components/ag-grid/GraphGrid';
import Link from '@/components/link';
import PageHeader from '@/components/template/common/PageHeader';
import { useUserRoleDeleteMutation } from '@/gql/mutation/userRole/userRoleDelete.generated';

import RoleForm from './form';

export default function UserRoles() {
  // eslint-disable-next-line  @typescript-eslint/no-explicit-any
  const [role, setRole] = useState<any>(null);
  const gridRef = useRef<GraphGrid>(null);
  const [deleteRole, { loading }] = useUserRoleDeleteMutation();
  const renderActionCell = ({ data }: ICellRendererParams) => (
    <>
      <Link className="ml-3 text-meta-5" href={`/backoffice/system/role/${data.id}`}>{t`Edit`}</Link>
      <Popconfirm
        title={t`Are you sure to delete this line?`}
        onConfirm={() =>
          deleteRole({ variables: { id: data.id } }).then(() => {
            message.success(t`User role successfully deleted`);
            gridRef.current!.api.refreshServerSide({ purge: true });
          })
        }
        okButtonProps={{ loading }}
        okType="danger"
        okText={t`Remove`}
      >
        <Button type="text" danger>{t`Delete`}</Button>
      </Popconfirm>
    </>
  );
  return (
    <>
      <PageHeader
        title={t`User roles`}
        rightSection={
          <div className="flex flex-row gap-2">
            <Button type="primary" onClick={() => setRole({})}>
              {t`Add role`}
            </Button>
          </div>
        }
      />
      <GraphGrid
        ref={gridRef}
        colState="system_role.all"
        rowHeight={40}
        pagination={true}
        paginationPageSize={50}
        graphQuery={generateGraphQuery}
        parseResponse={(d) => ({ rows: d.data?.userRoles?.nodes, total: d.data?.userRoles.totalCount })}
        columnDefs={[
          {
            field: 'id',
            headerName: t`ID`,
            type: 'id',
            hide: true,
          },
          {
            pinned: 'left',
            sortable: false,
            filter: false,
            headerName: t`Action`,
            width: 150,
            cellRenderer: renderActionCell,
          },
          {
            field: 'name',
            headerName: t`Name`,
            flex: 1,
            type: 'text',
          },
          {
            field: 'createdAt',
            headerName: t`Created at`,
            flex: 1,
            type: 'date',
          },
          {
            field: 'updatedAt',
            headerName: t`Updated at`,
            flex: 1,
            type: 'date',
          },
        ]}
        getRowId={(row) => row.data.id}
        cellSelection
        serverSideInitialRowCount={1}
        blockLoadDebounceMillis={50}
        className="w-full"
      />
      {!!role && (
        <RoleForm
          close={() => {
            setRole(null);
            gridRef.current!.api.refreshServerSide({ purge: true });
          }}
        />
      )}
    </>
  );
}

const generateGraphQuery: GraphQuery = (request, filter, sort, columns) => ({
  query: gql`
    query GetUserRoles ($first: Int, $offset: Int, $filter: UserRoleFilter, $sort: SortFilter) {
      userRoles (first: $first, offset: $offset, filter: $filter, sort: $sort) {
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
