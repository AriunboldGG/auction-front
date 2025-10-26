import React, { useState } from 'react';
import { ICellRendererParams } from '@ag-grid-community/core';
import { gql } from '@apollo/client';
import { t } from '@lingui/core/macro';
import { Button, Tag } from 'antd';

import EditUserModal from '@/app/[locale]/backoffice/merchants/components/editUserModal';
import GraphGrid, { GraphQuery } from '@/components/ag-grid/GraphGrid';
import MerchantUserForm from '@/components/data/merchantUserWithStoreForm';
import Panel from '@/components/template/common/Panel';
import { MerchantUserRole, MerchantUserStatus } from '@/gql/graphql';
// import { useMerchantUserRemoveMutation } from '@/gql/mutation/merchant/merchantUser/merchantUserRemove.generated';
import { formatGidToInt } from '@/utils/helper';
type UsersProps = {
  merchantId: string;
};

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

export default function Users({ merchantId }: UsersProps) {
  const [inviteModal, setInviteModal] = useState(false);
  const [selectedItem, setSelectedItem] = useState<any>();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const gridRef = React.useRef(null);

  return (
    <>
      <Panel
        title={t`Users`}
        hasHeader
        hasBodyPadding={false}
        headerRight={<Button type="dashed" danger onClick={() => setInviteModal(true)}>{t`Invite user`}</Button>}
      >
        <GraphGrid
          ref={gridRef}
          graphQuery={generateGraphQuery(merchantId)}
          parseResponse={(d) => ({
            rows: d.data?.merchantUsers?.nodes,
            total: d.data?.merchantUsers.totalCount,
          })}
          pagination={false}
          colState="merchant_users_list.all"
          rowHeight={40}
          components={[renderStatus, renderRole]}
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
            // {
            //   field: '',
            //   cellRenderer: renderId,
            //   filter: false,
            //   sortable: false,
            //   pinned: 'right',
            //   flex: 1,
            // },
            {
              field: 'createdAt',
              headerName: t`Created at`,
              type: 'date',
              flex: 1,
            },
          ]}
          getRowId={(row) => row.data.id}
          cellSelection
          serverSideInitialRowCount={1}
          blockLoadDebounceMillis={50}
          className="w-full"
          onRowSelected={(e) => {
            setSelectedItem(e.data);
            setIsModalOpen(true);
          }}
          rowSelection={{
            mode: 'singleRow',
            enableClickSelection: true,
            checkboxes: true,
          }}
        />
      </Panel>
      {inviteModal && <MerchantUserForm merchantId={merchantId} close={() => setInviteModal(false)} />}

      <EditUserModal
        data={selectedItem}
        close={() => {
          setIsModalOpen(false);
          setSelectedItem(undefined);
        }}
        userGridRef={gridRef}
        visible={isModalOpen}
      />
    </>
  );
}

function generateGraphQuery(merchantId: string): GraphQuery {
  return (request, filter, sort, columns) => {
    const filterWithMerchantId = { ...filter, merchantId: { eq: formatGidToInt(merchantId) } };
    return {
      query: gql`
        query GetUsersByMerchantId ($first: Int, $offset: Int, $filter: MerchantUserFilter) {
          merchantUsers(first: $first, offset: $offset, filter: $filter) {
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
        filter: filterWithMerchantId,
        sort,
      },
      fetchPolicy: 'network-only',
    };
  };
}
