import React, { useMemo, useRef, useState } from 'react';
import { FaRotate } from 'react-icons/fa6';
import { ICellRendererParams, RowSelectionOptions } from '@ag-grid-community/core';
import { gql } from '@apollo/client';
import { t } from '@lingui/core/macro';
import { Button, Card, Modal, notification, Popover } from 'antd';
import Cookie from 'js-cookie';

import GraphGrid, { GraphQuery } from '@/components/ag-grid/GraphGrid';
import PreHighlight from '@/components/template/PreHighlight';
import { useUserRoleAddUsersMutation } from '@/gql/mutation/userRole/addUsers.generated';
import { useUserRoleRemoveUserMutation } from '@/gql/mutation/userRole/removeUsers.generated';

type Props = {
  id: string;
};

export default function UserListByUserRole({ id }: Props) {
  const gridRef = useRef<GraphGrid>(null);
  const [addUser, setAddUser] = useState(false);

  const actionCellRenderer = (params: ICellRendererParams) => (
    <RemoveButton value={params.value} reload={() => gridRef?.current?.api.refreshServerSide({ purge: true })} />
  );
  return (
    <>
      <Card
        title={t`User`}
        extra={
          <div className="flex justify-center gap-3">
            <Button onClick={() => setAddUser(true)}>{t`Add user`}</Button>
            <Button icon={<FaRotate />} onClick={() => gridRef?.current?.api.refreshServerSide({ purge: true })} />
          </div>
        }
      >
        <GraphGrid
          ref={gridRef}
          graphQuery={generateGraphQuery(id)}
          autoSizeStrategy={{ type: 'fitCellContents' }}
          parseResponse={(d) => ({ rows: d.data?.users?.nodes, total: d.data?.users.totalCount })}
          columnDefs={[
            {
              field: 'id',
              type: 'id',
              sortable: false,
              filter: false,
              headerName: '',
              pinned: 'left',
              hide: true,
            },
            {
              field: 'firstName',
              headerName: t`First name`,
            },
            {
              field: 'lastName',
              headerName: t`Last name`,
            },
            {
              field: 'citizenIdNumber',
              headerName: t`Citizen ID`,
            },
            {
              field: 'phone',
              headerName: t`Phone`,
            },
            {
              field: 'email',
              headerName: t`Email`,
            },
            {
              field: 'roleMatrix',
              headerName: t`Role matrix`,
              cellRenderer: SeeRoleMatrix,
            },
            {
              field: 'id',
              headerName: t`Action`,
              cellRenderer: actionCellRenderer,
            },
          ]}
          getRowId={(row) => row.data.id}
          cellSelection
          serverSideInitialRowCount={1}
          blockLoadDebounceMillis={50}
        />
      </Card>
      {addUser && (
        <AddUserForRole
          roleId={id}
          assetId={Cookie.get('SP-REGION-ID') as string}
          close={() => {
            setAddUser(false);
            gridRef?.current?.api.refreshServerSide({ purge: true });
          }}
        />
      )}
    </>
  );
}

function generateGraphQuery(id: string | null): GraphQuery {
  return (request, filter, sort, columns) => {
    let modifiedFilter = filter;
    if (id) modifiedFilter = { ...filter, userRoleId: { eq: id } };
    return {
      query: gql`
              query GetUsersByRole ($first: Int, $offset: Int, $filter: UserFilter, $sort: SortFilter) {
                  users (first: $first, offset: $offset, filter: $filter, sort: $sort) {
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
        sort: sort,
      },
      fetchPolicy: 'network-only',
    };
  };
}

export function SeeRoleMatrix({ value }: ICellRendererParams) {
  const [visible, setVisible] = React.useState(false);
  if (!value) return null;
  return (
    <>
      <Popover
        onOpenChange={(v) => setVisible(v)}
        content={<PreHighlight data={value} style={{ maxHeight: '80vh', overflow: 'auto' }} />}
        trigger="click"
      >
        <Button type="default" size="small" variant="outlined" onClick={() => setVisible(!visible)}>
          {t`See role matrix`}
        </Button>
      </Popover>
    </>
  );
}

type RemoveButtonProps = {
  value: string;
  reload: () => void;
};
function RemoveButton({ value, reload }: RemoveButtonProps) {
  const [remove, { loading }] = useUserRoleRemoveUserMutation();
  return (
    <Button
      danger
      size="small"
      loading={loading}
      onClick={() => {
        remove({ variables: { input: { userIds: [value] } } }).then(() => {
          notification.success({ message: t`User removed` });
          reload();
        });
      }}
    >
      {t`Remove`}
    </Button>
  );
}

type AddUserProps = {
  roleId: string;
  assetId: string;
  close: () => void;
};

function AddUserForRole({ roleId, assetId, close }: AddUserProps) {
  const gridRef = useRef<GraphGrid>(null);
  const [add, { loading }] = useUserRoleAddUsersMutation();

  const rowSelection = useMemo<RowSelectionOptions | 'single' | 'multiple'>(
    () => ({
      mode: 'multiRow',
    }),
    [],
  );

  return (
    <Modal
      open
      title={t`Add user`}
      okText={t`Submit`}
      onCancel={close}
      okButtonProps={{ loading }}
      width={800}
      onOk={() => {
        const userIds = gridRef.current?.api.getSelectedRows().map((r) => r.id.toString()) as string[];
        add({ variables: { input: { id: roleId, assetId: assetId, userIds: userIds } } }).then(() => {
          notification.success({ message: t`User added` });
          close();
        });
      }}
    >
      <GraphGrid
        ref={gridRef}
        rowSelection={rowSelection}
        graphQuery={generateGraphQuery(null)}
        autoSizeStrategy={{ type: 'fitCellContents' }}
        parseResponse={(d) => ({ rows: d.data?.users?.nodes, total: d.data?.users.totalCount })}
        columnDefs={[
          {
            field: 'id',
            type: 'id',
            sortable: false,
            filter: false,
            headerName: '',
            pinned: 'left',
            hide: true,
          },
          {
            field: 'firstName',
            headerName: t`First name`,
          },
          {
            field: 'lastName',
            headerName: t`Last name`,
          },
          {
            field: 'citizenIdNumber',
            headerName: t`Citizen ID`,
          },
          {
            field: 'phone',
            headerName: t`Phone`,
          },
          {
            field: 'email',
            headerName: t`Email`,
          },
        ]}
        getRowId={(row) => row.data.id}
        cellSelection
        serverSideInitialRowCount={1}
        blockLoadDebounceMillis={50}
      />
    </Modal>
  );
}
