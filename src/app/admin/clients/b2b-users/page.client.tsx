'use client';

import React, { useContext } from 'react';
import { FaRotate } from 'react-icons/fa6';
import { IoSettingsOutline } from 'react-icons/io5';
import { ICellRendererParams } from '@ag-grid-community/core';
import { gql } from '@apollo/client';
import { t } from '@lingui/core/macro';
import { Button, Dropdown, message } from 'antd';

import CreditScoreModalForB2bUser from '@/app/[locale]/backoffice/clients/b2b-users/creditScoreModal';
import AddB2bUser from '@/app/[locale]/backoffice/clients/b2b-users/form';
import ChangeUserStatus from '@/app/[locale]/backoffice/clients/components/changeUserStatus';
import {
  renderConfirm,
  renderKycStatus,
  renderResponse,
  renderStatus,
} from '@/app/[locale]/backoffice/clients/components/renderHelpers';
import GraphGrid, { GraphQuery } from '@/components/ag-grid/GraphGrid';
import AddressForm from '@/components/form/addressForm';
import Link from '@/components/link';
import PageHeader from '@/components/template/common/PageHeader';
import { KycState, Status } from '@/gql/graphql';
import { useUserDeleteMutation } from '@/gql/mutation/user/userSoftDelete.generated';
import { formatGidToInt, HasPermissionByRoleName, IsAdmin } from '@/utils/helper';
import { UserContext } from '@/utils/providers';

import { RoleMatrixEnums } from '../../../../../../permissions_enum';

export default function B2bUserList() {
  const { user } = useContext(UserContext);
  const [currentUser, setCurrentUser] = React.useState<ICellRendererParams['data']>(null);
  const [deleteUser] = useUserDeleteMutation({ context: { upload: true } });

  const [changeStateModal, setChangeStateModal] = React.useState(false);
  const [changeLoanLimitModal, setChangeLoanLimitModal] = React.useState(false);
  const [showForm, setShowForm] = React.useState(false);
  const [addressForm, setAddressForm] = React.useState(false);

  const gridRef = React.useRef<GraphGrid>(null);

  if (!user) return <></>;

  const renderPinnedColumn = ({ data }: ICellRendererParams) => {
    if (IsAdmin(user) || HasPermissionByRoleName(user, [RoleMatrixEnums['User.update']])) {
      return (
        <div className="flex flex-row items-center gap-2">
          <Dropdown
            menu={{
              items: [
                {
                  label: 'Edit',
                  key: 1,
                  onClick: () => {
                    setCurrentUser(data);
                    setShowForm(true);
                  },
                },
                {
                  label: 'Change status',
                  key: 2,
                  onClick: () => {
                    setCurrentUser(data);
                    setChangeStateModal(true);
                  },
                },
                {
                  label: <p>{t`Change to current limit`}</p>,
                  key: 3,
                  onClick: () => {
                    setCurrentUser(data);
                    setChangeLoanLimitModal(true);
                  },
                },
                {
                  label: <p>{t`Address`}</p>,
                  key: 4,
                  onClick: () => {
                    setCurrentUser(data);
                    setAddressForm(true);
                  },
                },
                {
                  label: <p>{t`Delete`}</p>,
                  key: 5,
                  onClick: () => {
                    deleteUser({
                      variables: {
                        id: data.id,
                      },
                    }).then(() => {
                      message.success('User successfully deleted');
                    });
                  },
                },
              ],
            }}
            trigger={['click']}
          >
            <Button type="text">
              <IoSettingsOutline color="blue" size={16} />
            </Button>
          </Dropdown>
          <Link href={`/backoffice/clients/detail/${data.id}`}>
            {' '}
            <span>{formatGidToInt(data.id)}</span>
          </Link>
        </div>
      );
    } else {
      return (
        <Link className="ml-2 cursor-pointer" href={`/backoffice/clients/detail/${data.id}`}>
          {formatGidToInt(data.id)}
        </Link>
      );
    }
  };

  return (
    <>
      <PageHeader
        title={t`B2B users`}
        rightSection={
          <div className="flex flex-row gap-3">
            <Button onClick={() => gridRef.current?.api.refreshServerSide({ purge: true })} icon={<FaRotate />} />
            <Button
              type="primary"
              onClick={() => {
                setCurrentUser({});
                setShowForm(true);
              }}
            >{t`Add`}</Button>
          </div>
        }
      />
      <GraphGrid
        ref={gridRef}
        graphQuery={generateGraphQuery()}
        onFirstDataRendered={(params) => params.api.autoSizeAllColumns()}
        colState="b2b_users.all"
        rowHeight={40}
        pagination={false}
        parseResponse={(d) => ({ rows: d.data?.users?.nodes, total: d.data?.users.totalCount })}
        components={[renderConfirm, renderStatus, renderPinnedColumn, renderKycStatus, renderResponse]}
        columnDefs={[
          {
            field: 'id',
            type: 'id',
            headerName: t`ID`,
            width: 150,
            cellRenderer: renderPinnedColumn,
            pinned: 'left',
            cellStyle: { textAlign: 'center', color: 'black', fontWeight: 'bold', borderRight: '1px solid #f0f0f0' },
          },
          {
            field: 'state',
            headerName: t`State`,
            filter: 'agSetColumnFilter',
            type: 'text',
            cellStyle: { textAlign: 'center', fontSize: '14px', padding: 'center', color: '#0078FF', fontWeight: 'bold' },

            cellRenderer: renderKycStatus,
            filterParams: {
              excelMode: 'mac',
              newRowsAction: 'keep',
              values: Object.values(KycState).map((value) => value.toLowerCase()),
            },
          },
          {
            field: 'phone',
            headerName: t`Phone`,
            type: 'text',
            filterParams: {
              defaultOption: 'contains',
            },
          },
          {
            field: 'firstName',
            headerName: t`Organization name`,
            cellStyle: { textAlign: 'center', fontSize: '13px', color: 'black', fontWeight: 'bold' },
          },
          { field: 'citizenIdNumber', headerName: t`Citizen ID number`, type: 'text' },
          { field: 'email', headerName: t`Email` },
          {
            field: 'status',
            headerName: t`Status`,
            type: 'text',
            filter: 'agSetColumnFilter',
            cellRenderer: renderStatus,
            filterParams: {
              newRowsAction: 'keep',
              values: Object.keys(Status).map((key) => key.toLocaleLowerCase()),
            },
          },
          {
            field: 'currentLimit',
            headerName: t`Current limit`,
            filter: false,
            type: ['number', 'money'],
            cellStyle: { textAlign: 'center', fontSize: '14px', color: '#0078FF', fontWeight: 'bold' },
          },
          {
            field: 'loyaltyCategory.name',
            headerName: t`Loyalty level`,
            graph: 'loyaltyCategory {id name preferences}',
            filter: false,
          },
          { field: 'region.name', headerName: t`Region`, graph: 'region {id name}', filter: false },
          {
            field: 'confirmedAt',
            headerName: t`Confirmed at`,
            type: 'date',
            cellStyle: { textAlign: 'center', color: 'green', fontWeight: 'bold', borderRight: '1px solid #f0f0f0' },
          },
          {
            field: 'createdAt',
            headerName: t`Create at`,
            type: 'date',
            cellStyle: { textAlign: 'center', color: 'green', fontWeight: 'bold', borderRight: '1px solid #f0f0f0' },
          },
          { field: 'updatedAt', headerName: t`Updated at`, type: 'date' },
          { field: 'note', filter: false, headerName: t`Note` },
          { field: 'b2bContacts', filter: false, headerName: t`Contacts` },
        ]}
        getRowId={(row) => row.data.id}
        cellSelection
        serverSideInitialRowCount={1}
        blockLoadDebounceMillis={50}
        className="w-full"
      />
      {addressForm && (
        <AddressForm
          ownerId={currentUser?.id}
          close={() => {
            setCurrentUser(null);
            setAddressForm(false);
            gridRef.current?.api.refreshServerSide({ purge: true });
          }}
        />
      )}
      {showForm && (
        <AddB2bUser
          user={currentUser}
          close={() => {
            setCurrentUser(null);
            setShowForm(false);
            gridRef.current?.api.refreshServerSide({ purge: true });
          }}
        />
      )}
      {changeStateModal && (
        <ChangeUserStatus
          close={() => {
            setCurrentUser(null);
            setChangeStateModal(false);
            gridRef.current?.api.refreshServerSide({ purge: true });
          }}
          data={currentUser}
          visible={changeStateModal}
        />
      )}
      {changeLoanLimitModal && (
        <CreditScoreModalForB2bUser
          id={currentUser.id}
          close={() => {
            setCurrentUser(null);
            setChangeLoanLimitModal(false);
            gridRef.current?.api.refreshServerSide({ purge: true });
          }}
        />
      )}
    </>
  );
}

function generateGraphQuery(): GraphQuery {
  return (request, filter, sort, columns) => {
    const categoryFilter = { ...filter, isCompany: { eq: true } };
    return {
      query: gql`
        query GetLoyaltyCategoriesForSpecial($first: Int, $offset: Int, $filter: UserFilter, $sort: SortFilter) {
          users(first: $first, offset: $offset, filter: $filter, sort: $sort) {
            totalCount ${request.startRow! > 0 ? '@include(if: false)' : ''}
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
        filter: categoryFilter,
        sort,
      },
      fetchPolicy: 'network-only',
    };
  };
}
