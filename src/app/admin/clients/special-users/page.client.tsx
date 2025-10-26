'use client';

import React, { useContext } from 'react';
import { FaRotate } from 'react-icons/fa6';
import { IoRocketSharp, IoScanCircleSharp, IoSettingsOutline } from 'react-icons/io5';
import { MdDeleteForever } from 'react-icons/md';
import { ICellRendererParams } from '@ag-grid-community/core';
import { gql } from '@apollo/client';
import { t } from '@lingui/core/macro';
import { Button, Dropdown, message } from 'antd';

import ChangeUserLoanLimit from '@/app/[locale]/backoffice/clients/components/changeUserLoanLimit';
import ChangeUserStatus from '@/app/[locale]/backoffice/clients/components/changeUserStatus';
import {
  renderConfirm,
  renderKycStatus,
  renderResponse,
  renderStatus,
} from '@/app/[locale]/backoffice/clients/components/renderHelpers';
import GraphGrid, { GraphQuery } from '@/components/ag-grid/GraphGrid';
import Link from '@/components/link';
import PageHeader from '@/components/template/common/PageHeader';
import { KycState, Status } from '@/gql/graphql';
import { useUserDeleteMutation } from '@/gql/mutation/user/userSoftDelete.generated';
import { formatGidToInt, HasPermissionByRoleName, IsAdmin } from '@/utils/helper';
import { UserContext } from '@/utils/providers';

import { RoleMatrixEnums } from '../../../../../../permissions_enum';

export default function SpecialUserList() {
  const { user } = useContext(UserContext);
  const [currentUser, setCurrentUser] = React.useState<ICellRendererParams['data']>(null);
  const [deleteUser] = useUserDeleteMutation({ context: { upload: true } });

  const [changeStateModal, setChangeStateModal] = React.useState(false);
  const [changeLoanLimitModal, setChangeLoanLimitModal] = React.useState(false);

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
                  label: 'Change status',
                  icon: <IoRocketSharp color="black" size={18} />,
                  key: 10,
                  onClick: () => {
                    setCurrentUser(data);
                    setChangeStateModal(true);
                  },
                },
                {
                  label: <p>{t`Change to current limit`}</p>,
                  icon: <IoScanCircleSharp color="black" size={18} />,
                  key: 20,
                  onClick: () => {
                    setCurrentUser(data);
                    setChangeLoanLimitModal(true);
                  },
                },
                {
                  label: <p>{t`Delete`}</p>,
                  icon: <MdDeleteForever color="red" size={18} />,
                  key: 1,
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
        title={t`Special users`}
        rightSection={<Button onClick={() => gridRef.current?.api.refreshServerSide({ purge: true })} icon={<FaRotate />} />}
      />
      <GraphGrid
        ref={gridRef}
        graphQuery={generateGraphQuery()}
        onFirstDataRendered={(params) => params.api.autoSizeAllColumns()}
        pagination={true}
        colState="special_users.all"
        rowHeight={40}
        paginationPageSize={100}
        paginationPageSizeSelector={true}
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
            headerName: t`Firstname`,
            cellStyle: { textAlign: 'center', fontSize: '13px', color: 'black', fontWeight: 'bold' },
          },
          { field: 'lastName', headerName: t`Lastname` },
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
        ]}
        getRowId={(row) => row.data.id}
        cellSelection
        serverSideInitialRowCount={1}
        blockLoadDebounceMillis={50}
        className="w-full"
      />
      <ChangeUserStatus
        close={() => {
          setChangeStateModal(false);
          gridRef.current?.api.refreshServerSide({ purge: true });
        }}
        data={currentUser}
        visible={changeStateModal}
      />

      <ChangeUserLoanLimit
        close={() => {
          setChangeLoanLimitModal(false);
          gridRef.current?.api.refreshServerSide({ purge: true });
        }}
        data={currentUser}
        visible={changeLoanLimitModal}
      />
    </>
  );
}

function generateGraphQuery(): GraphQuery {
  return (request, filter, sort, columns) => {
    const categoryFilter = { ...filter, isSpecial: { eq: true } };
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
