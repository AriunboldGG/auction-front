'use client';

import React, { useContext, useEffect, useRef, useState } from 'react';
import { FaRotateRight } from 'react-icons/fa6';
import { IoSettingsOutline, IoSparklesOutline, IoToggleOutline, IoTrendingUp } from 'react-icons/io5';
import { MdDeleteForever } from 'react-icons/md';
import { RiFileExcel2Fill } from 'react-icons/ri';
import { ICellRendererParams } from '@ag-grid-community/core';
import { gql } from '@apollo/client';
import { t } from '@lingui/core/macro';
import { Button, Checkbox, Dropdown, message, Tour, TourProps } from 'antd';

// import moment from 'moment/moment';
import {
  renderConfirm,
  renderKycStatus,
  renderResponse,
  renderStatus,
} from '@/app/[locale]/backoffice/clients/components/renderHelpers';
import SpecialUserModal from '@/app/[locale]/backoffice/clients/components/specialUserModal';
// import UserDashboard from '@/app/[locale]/backoffice/clients/components/usersDashboard';
import GraphGrid, { GraphQuery } from '@/components/ag-grid/GraphGrid';
// import DateRangePicker from '@/components/form/fields/DateRangePicker';
import Link from '@/components/link';
import PageHeader from '@/components/template/common/PageHeader';
import { KycState, Status } from '@/gql/graphql';
import { useUserDeleteMutation } from '@/gql/mutation/user/userSoftDelete.generated';
import { formatGidToInt, HasPermissionByRoleName, IsAdmin } from '@/utils/helper';
import { UserContext } from '@/utils/providers';

import { RoleMatrixEnums } from '../../../../../permissions_enum';
import ChangeUserLoanLimit from './components/changeUserLoanLimit';
import ChangeUserStatus from './components/changeUserStatus';

export default function UserList() {
  const ref1 = useRef(null);
  const ref2 = useRef(null);
  const ref3 = useRef(null);
  const ref4 = useRef(null);
  const [doNotShowAgain, setDoNotShowAgain] = useState(false);
  const [open, setOpen] = useState<boolean>(true);
  const { user } = useContext(UserContext);
  const gridRef = useRef<GraphGrid>(null);
  // const { token } = theme.useToken();
  const [currentUser, setCurrentUser] = React.useState<ICellRendererParams['data']>(null);
  const [deleteUser] = useUserDeleteMutation({ context: { upload: true } });
  const [specialModal, setSpeicalModal] = useState(false);
  useEffect(() => {
    const hasSeenTour = localStorage.getItem('hasSeenTour') === 'true';
    if (!hasSeenTour && !doNotShowAgain) {
      setOpen(true);
      localStorage.setItem('hasSeenTour', 'true');
    } else {
      setOpen(false);
    }
  }, [doNotShowAgain]);

  // const [loadingD, setLoadingD] = React.useState(false);
  const handleRefresh = () => {
    // setLoadingD(true); // Start loading before refresh
    gridRef.current?.api.refreshServerSide({ purge: true });

    // Simulate the loading process for the refresh (you can replace this with your actual data refresh logic)
    // setTimeout(() => {
    //   setLoadingD(false); // Stop loading after the refresh
    // }, 1000); // Adjust the timeout duration to match your actual data refresh time
  };
  // const panelStyle: React.CSSProperties = {
  //   marginBottom: 24,
  //   background: token.colorFillAlter,
  //   borderRadius: token.borderRadiusLG,
  //   border: 'none',
  // };
  const [changeStateModal, setChangeStateModal] = React.useState(false);
  const [changeLoanLimitModal, setChangeLoanLimitModal] = React.useState(false);

  if (!user) return <></>;

  const renderPinnedColumn = ({ data }: ICellRendererParams) => {
    if (IsAdmin(user) || HasPermissionByRoleName(user, [RoleMatrixEnums['User.update']])) {
      return (
        <div className="flex flex-row items-center gap-2">
          <Dropdown
            menu={{
              items: [
                {
                  label: t`Change user status`,
                  icon: <IoToggleOutline color="black" size={18} />,
                  key: 10,
                  onClick: () => {
                    setCurrentUser(data);
                    setChangeStateModal(true);
                  },
                },
                {
                  label: data.isSpecial ? t`Cancel special` : t`Make special`,
                  icon: <IoSparklesOutline color="black" size={18} />,
                  key: 30,
                  onClick: () => {
                    setCurrentUser(data);
                    setSpeicalModal(true);
                  },
                },
                {
                  label: <p>{t`Change to current limit`}</p>,
                  icon: <IoTrendingUp color="black" size={18} />,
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
                  onClick: () =>
                    deleteUser({ variables: { id: data.id } }).then(() => message.success('User successfully deleted')),
                },
              ],
            }}
            trigger={['click']}
          >
            <Button type="text" ref={ref3}>
              <IoSettingsOutline color="blue" size={16} />
            </Button>
          </Dropdown>
          <Link href={`/backoffice/clients/detail/${data.id}`}>
            {' '}
            <span ref={ref4}>{formatGidToInt(data.id)}</span>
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

  const onClickExport = () => {
    gridRef.current!.api.exportDataAsExcel({
      fileName: 'Regular users.xlsx',
      sheetName: 'StorePay',
    });
  };

  const steps: TourProps['steps'] = [
    {
      title: 'Filter by date',
      description: (
        <div>
          Please select the date range to filter the data. <br />
          <br />
          <Checkbox onChange={(e) => setDoNotShowAgain(e.target.checked)}> Do not show again</Checkbox>
        </div>
      ),
      target: () => ref1.current,
    },
    { title: 'Download excel file here.', target: () => ref2.current },
    { title: 'Change user state', description: 'Change user state and loan limit here.', target: () => ref3.current },
    { title: 'User detail page', target: () => ref4.current },
  ];
  // @ts-ignore
  // const getItems: (panelStyle: CSSProperties) => CollapseProps['items'] = (style: React.CSSProperties) => [
  //   {
  //     key: '1',
  //     label: t`Filter`,
  //     children: (
  //       <Row className="p-4">
  //         <Col xs={12} sm={8} md={4} className="pl-4">
  //           <div className="font-italic mb-2 text-sm"> {t`Create date`}</div>
  //           <DateRangePicker
  //             value={[new Date(), new Date()]}
  //             onChange={(val) => {
  //               gridRef.current!.api.getColumnFilterInstance('createdAt').then((instance) => {
  //                 instance?.setModel({
  //                   type: 'inRange',
  //                   dateFrom: moment(val.from as Date).format('YYYY-MM-DD HH:mm:ss'),
  //                   dateTo: moment(val.to as Date).format('YYYY-MM-DD HH:mm:ss'),
  //                 });
  //                 gridRef.current!.api.onFilterChanged();
  //               });
  //             }}
  //           />
  //         </Col>
  //
  //         <Col xs={12} sm={8} md={4} className="pl-4">
  //           <div className="font-italic mb-2 text-sm"> {t`Update date`}</div>
  //           <DateRangePicker
  //             value={[new Date(), new Date()]}
  //             onChange={(val) => {
  //               gridRef.current!.api.getColumnFilterInstance('updatedAt').then((instance) => {
  //                 instance?.setModel({
  //                   type: 'inRange',
  //                   dateFrom: moment(val.from as Date).format('YYYY-MM-DD HH:mm:ss'),
  //                   dateTo: moment(val.to as Date).format('YYYY-MM-DD HH:mm:ss'),
  //                 });
  //                 gridRef.current!.api.onFilterChanged();
  //               });
  //             }}
  //           />
  //         </Col>
  //       </Row>
  //     ),
  //     style: style,
  //   },
  // ];
  return (
    <>
      <PageHeader
        title={t`Regular users`}
        rightSection={
          <div className="flex flex-col gap-4 md:flex-row">
            <div className="flex flex-row gap-2">
              <Button type="primary" icon={<FaRotateRight />} onClick={handleRefresh} />
              <Button
                type="dashed"
                ref={ref2}
                onClick={onClickExport}
                style={{ backgroundColor: '#38a169', color: '#ffffff', borderColor: '#38a169' }}
                icon={<RiFileExcel2Fill color="white" />}
              >
                {t`Download excel`}
              </Button>
            </div>
          </div>
        }
      />
      {/*<UserDashboard loadingD={loadingD} />*/}
      {/*<Collapse*/}
      {/*  ref={ref1}*/}
      {/*  bordered={false}*/}
      {/*  defaultActiveKey={['1']}*/}
      {/*  // expandIcon={({ isActive }) => <CaretRightOutlined rotate={isActive ? 90 : 0} />}*/}
      {/*  style={{ background: token.colorBgContainer }}*/}
      {/*  items={getItems(panelStyle)}*/}
      {/*/>*/}
      {/*<Button type="primary" onClick={() => setOpen(true)}>*/}
      {/*  Begin Tour*/}
      {/*</Button>*/}
      <Tour
        open={open}
        onClose={() => {
          setOpen(false);
          localStorage.setItem('hasSeenTour', 'true');
          if (doNotShowAgain) {
            localStorage.setItem('doNotShowAgain', 'true');
          }
        }}
        steps={steps}
      />
      <GraphGrid
        ref={gridRef}
        graphQuery={generateGraphQuery}
        onFirstDataRendered={(params) => params.api.autoSizeAllColumns()}
        pagination={true}
        paginationPageSize={100}
        paginationPageSizeSelector={true}
        colState="users_list.all"
        rowHeight={40}
        parseResponse={(d) => ({ rows: d.data?.users?.nodes, total: d.data?.users.totalCount })}
        components={[renderConfirm, renderStatus, renderPinnedColumn, renderKycStatus, renderResponse]}
        columnDefs={[
          // {
          //   headerName: 'No',
          //   valueGetter: 'node.rowIndex + 1',
          //   width: 80,
          //   filter: false,
          //   pinned: 'left',
          // },
          {
            field: 'id',
            type: 'id',
            headerName: 'ID',
            width: 150,
            cellRenderer: renderPinnedColumn,
            valueGetter: ({ data }) => formatGidToInt(data.id),
            pinned: 'left',
            cellStyle: { textAlign: 'center', color: 'black', fontWeight: 'bold', borderRight: '1px solid #f0f0f0' },
          },
          { field: 'username', headerName: t`Username`, type: 'text', hide: true },
          {
            field: 'state',
            headerName: t`State`,
            filter: 'agSetColumnFilter',
            type: 'text',
            cellStyle: { textAlign: 'center', fontSize: '14px', padding: 'center', color: '#0078FF', fontWeight: 'bold' },

            cellRenderer: renderKycStatus,
            // filterParams: {
            //   excelMode: 'mac',
            //   newRowsAction: 'keep',
            //   values: Object.values(KycState)
            //     .filter((value) => value !== KycState.MerchantUserPending) // Exclude MerchantUserPending
            //     .map((value) => value),
            // },
            filterParams: {
              excelMode: 'mac',
              newRowsAction: 'keep',
              values: Object.values(KycState).map((value) => value.toLowerCase()),
            },
          },

          { field: 'phone', headerName: t`Phone`, type: 'text', filterParams: { defaultOption: 'contains' } },
          {
            field: 'firstName',
            headerName: t`Firstname`,
            cellStyle: { textAlign: 'center', fontSize: '13px', color: 'black', fontWeight: 'bold' },
          },
          { field: 'lastName', headerName: t`Lastname` },
          { field: 'citizenIdNumber', headerName: t`Citizen ID number`, type: 'text' },
          { field: 'email', headerName: t`Email` },
          { field: 'isSpecial', headerName: t`Is special user`, type: 'boolean' },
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
            field: 'maxLimit',
            headerName: t`Current limit`,
            filter: false,
            type: ['number', 'money'],
            cellStyle: { textAlign: 'center', fontSize: '14px', color: '#0078FF', fontWeight: 'bold' },
          },
          {
            field: 'currentLimit',
            headerName: t`Possible credit rights`,
            filter: false,
            type: ['number', 'money'],
            cellStyle: { textAlign: 'center', fontSize: '14px', color: '#0078FF', fontWeight: 'bold' },
          },
          {
            field: 'spcBaseLimit',
            headerName: t`SPC credit rights`,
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
          { field: 'region.name', headerName: t`Region`, graph: 'region {id name}', filter: false, hide: true },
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
          { field: 'note', filter: false, headerName: t`Note`, cellRenderer: renderResponse },
        ]}
        getRowId={(row) => row.data.id}
        cellSelection
        serverSideInitialRowCount={1}
        blockLoadDebounceMillis={50}
        className="w-full"
      />
      {specialModal && (
        <SpecialUserModal
          user={currentUser}
          close={() => {
            setSpeicalModal(false);
            gridRef.current?.api.refreshServerSide({ purge: true });
          }}
        />
      )}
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

const generateGraphQuery: GraphQuery = (request, filter, sort, columns) => {
  const categoryFilter = { ...filter };
  // // const categoryFilter = {
  // //   ...filter,
  // //   state: {
  // //     ...(filter.state || {}),
  // //     notEq: 'merchant_user_pending', // Static filter
  // //     eq: filter.state?.eq || undefined, // Dynamic filter for equality
  // //   },
  // // };
  // const categoryFilter = {
  //   AND: [
  //     { state: { notEq: 'merchant_user_pending' } }, // Exclude pending state
  //   ],
  // };
  const defaultSort = { field: 'id', direction: 'desc' };
  return {
    query: gql`
      query users($first: Int, $offset: Int, $filter: UserFilter, $sort: SortFilter) {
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
      filter: categoryFilter,
      sort: sort || defaultSort,
    },
    fetchPolicy: 'network-only',
  };
};
