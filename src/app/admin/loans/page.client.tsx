'use client';

import React, { type CSSProperties } from 'react';
import { FaRotateRight } from 'react-icons/fa6';
import { RiFileExcel2Fill } from 'react-icons/ri';
import { ICellRendererParams } from '@ag-grid-community/core';
import { gql } from '@apollo/client';
import { t } from '@lingui/core/macro';
import { Button, Col, Collapse, type CollapseProps, DatePicker, Form, Input, Modal, Row, Select, theme } from 'antd';
import dayjs from 'dayjs';

import { cellRenderLoanStatus, cellRenderQuality } from '@/app/[locale]/backoffice/loans/components/cellRenderer';
import LoanDetailModal from '@/app/[locale]/backoffice/loans/components/loanDetail';
import Loading from '@/app/[locale]/merchant-web/loading';
import GraphGrid, { GraphQuery } from '@/components/ag-grid/GraphGrid';
import { JobList } from '@/components/display/job/JobList';
import { useReportGenerate } from '@/components/display/job/useReportGenerate';
import PageHeader from '@/components/template/common/PageHeader';
import { LoanQuality, LoanStatus } from '@/gql/graphql';
import { useJobLogsQuery } from '@/gql/query/jobs/jobs.generated';
import { useGetLoanProductsQuery } from '@/gql/query/loanProducts/loanProducts.generated';
import { formatGidToInt } from '@/utils/helper';

export default function LoanProducts() {
  const [loanId, setLoanId] = React.useState<string | undefined>();
  const gridRef = React.useRef<GraphGrid>(null);
  const { token } = theme.useToken();
  const { data: loanProductData, loading } = useGetLoanProductsQuery();

  const renderPinnedColumn = ({ data }: ICellRendererParams) => (
    <button className="text-primary" onClick={() => setLoanId(data.id)}>
      {data.number}
    </button>
  );
  // const renderLoanId = ({ value }: ICellRendererParams) => (
  //   <div className="flex flex-row items-center gap-2">
  //     <span className="cursor-pointer">{formatGidToInt(value).toString()}</span>
  //   </div>
  // );
  const renderLoanId = ({ value }: ICellRendererParams) => (
    <div className="flex flex-row items-center gap-2">
      <span className="cursor-pointer">{value}</span>
    </div>
  );
  // const [loadingD, setLoadingD] = React.useState(false);
  const handleRefresh = () => {
    // setLoadingD(true); // Start loading before refresh
    gridRef.current?.api.refreshServerSide({ purge: true });
  };

  const panelStyle: React.CSSProperties = {
    marginBottom: 24,
    background: token.colorFillAlter,
    borderRadius: token.borderRadiusLG,
    border: 'none',
  };

  // const onClickExport = () => {
  //   gridRef.current!.api.setColumnsVisible(['id', 'user.id', 'user.firstName', 'user.lastName', 'user.email'], true);
  //   gridRef.current!.api.exportDataAsExcel({
  //     fileName: 'storepay-loans.xlsx',
  //     sheetName: 'StorePay',
  //     allColumns: true,
  //     processCellCallback: (params) => {
  //       if (!params.column.isVisible() && params.node) {
  //         return params.node.data[params.column.getColId()];
  //       }
  //       return params.value;
  //     },
  //   });
  //   gridRef.current!.api.setColumnsVisible(['id', 'user.id', 'user.firstName', 'user.lastName', 'user.email'], false);
  // };

  // @ts-ignore
  const getItems: (panelStyle: CSSProperties) => CollapseProps['items'] = (style: React.CSSProperties) => [
    {
      key: '1',
      label: t`Filter`,
      children: (
        <>
          <Row gutter={20}>
            <Col xs={12} sm={8} md={4}>
              <div className="font-italic mb-2 text-sm"> {t`Number`}</div>
              <Input
                placeholder={t`Phone`}
                type="number"
                onChange={(e) => {
                  const filterModel = gridRef.current?.api.getFilterModel();
                  const newModel = { filterType: 'text', type: 'equals', filter: e.target.value };
                  gridRef.current?.api.setFilterModel({ ...filterModel, number: newModel });
                  gridRef.current?.api.onFilterChanged();
                }}
              />
            </Col>
            <Col xs={12} sm={8} md={4}>
              <div className="font-italic mb-2 text-sm"> {t`Citizen number`}</div>
              <Input
                placeholder={t`Citizen number`}
                onChange={(e) => {
                  const filterModel = gridRef.current?.api.getFilterModel();
                  const newModel = { filterType: 'text', type: 'equals', filter: e.target.value };
                  gridRef.current?.api.setFilterModel({ ...filterModel, 'user.citizenIdNumber': newModel });
                  gridRef.current?.api.onFilterChanged();
                }}
              />
            </Col>
            <Col xs={12} sm={8} md={4}>
              <div className="font-italic mb-2 text-sm"> {t`Phone`}</div>
              <Input
                placeholder={t`Phone`}
                type="number"
                onChange={(e) => {
                  const filterModel = gridRef.current?.api.getFilterModel();
                  const newModel = { filterType: 'text', type: 'equals', filter: e.target.value };
                  gridRef.current?.api.setFilterModel({ ...filterModel, 'user.phone': newModel });
                  gridRef.current?.api.onFilterChanged();
                }}
              />
            </Col>
            <Col xs={12} sm={8} md={4}>
              <div className="font-italic mb-2 text-sm"> {t`Store name`}</div>
              <Input
                placeholder={t`Store name`}
                onChange={(e) => {
                  const filterModel = gridRef.current?.api.getFilterModel();
                  const newModel = { filterType: 'text', type: 'equals', filter: e.target.value };
                  gridRef.current?.api.setFilterModel({ ...filterModel, 'store.name': newModel });
                  gridRef.current?.api.onFilterChanged();
                }}
              />
            </Col>
            <Col xs={12} sm={8} md={4}>
              <div className="font-italic mb-2 text-sm"> {t`Start date`}</div>
              <DatePicker
                className="w-full"
                showTime
                format="YYYY-MM-DD HH:mm:ss"
                onChange={(val) => {
                  const filterModel = gridRef.current?.api.getFilterModel();
                  const newModel = {
                    filterType: 'date',
                    type: 'greaterThan',
                    dateFrom: dayjs(val).format('YYYY-MM-DD HH:mm:ss'),
                  };
                  gridRef.current?.api.setFilterModel({ ...filterModel, startDate: newModel });
                  gridRef.current?.api.onFilterChanged();
                }}
              />
            </Col>
            <Col xs={12} sm={8} md={4}>
              <div className="font-italic mb-2 text-sm"> {t`End date`}</div>
              <DatePicker
                className="w-full"
                showTime
                format="YYYY-MM-DD HH:mm:ss"
                onChange={(val) => {
                  const filterModel = gridRef.current?.api.getFilterModel();
                  const newModel = { filterType: 'date', type: 'lessThan', dateFrom: dayjs(val).format('YYYY-MM-DD HH:mm:ss') };
                  gridRef.current?.api.setFilterModel({ ...filterModel, endDate: newModel });
                  gridRef.current?.api.onFilterChanged();
                }}
              />
            </Col>
          </Row>
          <div className="mt-3 text-right">
            <Button
              type="dashed"
              danger
              onClick={() => {
                gridRef.current!.api.setFilterModel({});
                gridRef.current!.api.onFilterChanged();
              }}
            >{t`Clear`}</Button>
          </div>
        </>
      ),
      style: style,
    },
  ];
  if (loading) return <Loading />;

  return (
    <>
      <PageHeader
        title={t`Loans`}
        rightSection={
          <div className="flex flex-row gap-2">
            <Button type="primary" icon={<FaRotateRight />} onClick={handleRefresh} />
            <ExportBtn />
          </div>
        }
      />
      {/*<LoansDashboard loadingD={loadingD} regionId={Cookie.get('SP-REGION-ID')} />*/}
      <Collapse
        bordered={false}
        defaultActiveKey={['1']}
        // expandIcon={({ isActive }) => <CaretRightOutlined rotate={isActive ? 90 : 0} />}
        style={{ background: token.colorBgContainer }}
        items={getItems(panelStyle)}
      />
      <GraphGrid
        ref={gridRef}
        graphQuery={generateGraphQuery}
        parseResponse={(d) => ({ rows: d.data?.loans?.nodes, total: d.data?.loans.totalCount })}
        pagination={true}
        paginationPageSize={50}
        paginationPageSizeSelector={true}
        colState="loans.all"
        rowHeight={40}
        columnDefs={[
          {
            field: 'id',
            headerName: t`ID`,
            type: 'number',
            width: 120,
            valueGetter: ({ data }) => formatGidToInt(data.id),
            cellRenderer: renderLoanId,
            filterParams: { defaultOption: 'equals' },
            cellClass: 'fc',
          },
          {
            field: 'user.phone',
            graph: 'user { id phone }',
            headerName: t`Phone`,
            filterParams: { defaultOption: 'equals' },
            width: 150,
            cellClass: 'fc',
          },
          {
            field: 'number',
            headerName: t`Number`,
            width: 150,
            cellRenderer: renderPinnedColumn,
            filterParams: { defaultOption: 'equals' },
            pinned: 'left',
            cellClass: 'fc',
          },
          {
            field: 'status',
            headerName: t`Status`,
            type: 'text',
            cellRenderer: cellRenderLoanStatus,
            filter: 'agSetColumnFilter',
            width: 150,
            filterParams: {
              newRowsAction: 'keep',
              width: 50,
              values: Object.keys(LoanStatus).map((key) => key.toLowerCase()),
            },
          },

          {
            field: 'amount',
            type: ['number', 'money'],
            cellStyle: { textAlign: 'start' },
            headerName: t`Loan Amount`,
            width: 150,
          },
          { field: 'paidAmount', type: ['number', 'money'], headerName: t`Loan paid Amount`, width: 150 },
          { field: 'totalPenalty', type: ['number', 'money'], headerName: t`Total penalty`, width: 120 },
          { field: 'balance', type: ['number', 'money'], headerName: t`Balance`, width: 150 },

          { field: 'principalBalance', filter: false, type: ['number', 'money'], headerName: t`Principal`, width: 180 },
          {
            field: 'totalPaidPenalty',
            filter: false,
            type: ['number', 'money'],
            headerName: t`Paid penalty`,
            width: 150,
          },
          { field: 'user.id', graph: 'user {id}', hide: true },
          { field: 'user.firstName', graph: 'user {id firstName}', type: 'text', hide: true },
          { field: 'user.lastName', graph: 'user {id lastName}', hide: true },
          {
            field: 'user.shortName',
            filter: false,
            graph: 'user {id, shortName}',
            headerName: t`Short name`,
            cellStyle: { textAlign: 'start' },
          },
          { field: 'user.email', graph: 'user {id, email}', hide: true },
          { field: 'user.citizenIdNumber', graph: 'user {id, citizenIdNumber}', headerName: t`Citizen Id Number` },
          {
            field: 'product.name',
            graph: 'product {name}',
            type: 'text',
            headerName: t`Loan product`,
            filter: 'agSetColumnFilter',
            filterParams: {
              newRowsAction: 'keep',
              values: loanProductData?.loanProducts.nodes.map((p) => p.name) || [],
            },
            cellStyle: { textAlign: 'start' },
          },

          // {
          //   field: 'totalUnpaidPenalty',
          //   filter: false,
          //   type: ['number', 'money'],
          //   headerName: t`Unpaid penalty`,
          //   cellStyle: { textAlign: 'start', , color: 'red' },
          //   cellDataType: 'number',
          // },
          { field: 'difAmount', filter: false, type: ['number', 'money'], headerName: t`Cash amount` },
          {
            field: 'preferences',
            headerName: t`overdue_count`,
            cellStyle: { textAlign: 'start', color: 'red' },
            filter: false,
            cellRenderer: ({ value }: ICellRendererParams) => value?.overdue_count ?? 'N/A', // Default to 'N/A' if the value is missing
          },
          { field: 'store.name', graph: 'store {name}', headerName: t`Store` },
          { field: 'merchant.name', graph: 'merchant {name}', headerName: t`Merchant` },
          { field: 'description', headerName: t`Description` },
          { field: 'externalId', headerName: 'External ID' },
          {
            field: 'store.contractType',
            type: 'text',
            graph: 'store {id contractType}',
            headerName: t`Contract type`,
            hide: true,
          },
          { field: 'startDate', type: 'date', headerName: t`Start date` },
          { field: 'endDate', type: 'date', headerName: t`End date` },
          { field: 'confirmedAt', type: 'date', headerName: t`Confirmed date`, cellStyle: greenStyle },
          { field: 'rejectedAt', type: 'date', headerName: t`Rejected date`, cellStyle: greenStyle },
          { field: 'expiredAt', type: 'date', headerName: t`Expired date`, cellStyle: greenStyle },
          { field: 'refundedAt', type: 'date', headerName: t`Refunded date`, cellStyle: greenStyle },
          { field: 'closedAt', type: 'date', headerName: t`Closed date`, cellStyle: greenStyle },
          {
            field: 'canceledAt',
            type: 'date',
            headerName: t`Canceled date`,
            cellStyle: { textAlign: 'center', color: 'red', borderRight: '1px solid #f0f0f0' },
          },
          { field: 'createdAt', type: 'date', headerName: t`Created date`, cellStyle: greenStyle },
          { field: 'updatedAt', type: 'date', headerName: t`Update date`, cellStyle: greenStyle },
          {
            field: 'quality',
            type: 'text',
            headerName: t`Quality`,
            cellRenderer: cellRenderQuality,
            filter: 'agSetColumnFilter',
            filterParams: {
              newRowsAction: 'keep',
              values: Object.keys(LoanQuality).map((key) => key.toLowerCase()),
            },
            width: 150,
          },
          // {
          //   field: 'v3Payments',
          //   type: 'text',
          //   headerName: t`V3 payments`,
          //   filter: false,
          //   sortable: false,
          //   cellRenderer: V3Payments,
          // },
        ]}
        getRowId={(row) => row.data.id}
        cellSelection
        serverSideInitialRowCount={1}
        // blockLoadDebounceMillis={50}
        className="w-full"
      />
      {loanId && <LoanDetailModal id={loanId} close={() => setLoanId(undefined)} />}
    </>
  );
}

function ExportBtn() {
  const [open, setOpen] = React.useState(false);
  const jobLogsQuery = useJobLogsQuery({
    variables: { filter: { jobType: { eq: 'Reporting::Xls::Loan' } }, first: 5 },
    fetchPolicy: 'network-only',
    skip: !open,
  });

  const [generate, { loading: generating }] = useReportGenerate({ refetch: jobLogsQuery.refetch });

  return (
    <>
      <Button
        type="dashed"
        onClick={() => setOpen(true)}
        style={{ backgroundColor: '#38a169', color: '#ffffff', borderColor: '#38a169' }}
        icon={<RiFileExcel2Fill color="white" />}
      >
        {t`Download excel`}
      </Button>
      <Modal destroyOnClose open={open} onClose={() => setOpen(false)} width="auto" onCancel={() => setOpen(false)} closable>
        {open && (
          <>
            <Form
              initialValues={{ by: 'created_at', from: dayjs().subtract(1, 'month'), to: dayjs().endOf('day') }}
              className="grid grid-cols-4 gap-4"
              onFinish={(params) => generate({ variables: { input: { params } } })}
            >
              <Form.Item name="by">
                <Select>
                  <Select.Option value="created_at">{t`Created at`}</Select.Option>
                  <Select.Option value="closed_at">{t`Closed at`}</Select.Option>
                  <Select.Option value="start_date">{t`Start date`}</Select.Option>
                  <Select.Option value="end_date">{t`End date`}</Select.Option>
                </Select>
              </Form.Item>
              <Form.Item name="from">
                <DatePicker className="w-full" />
              </Form.Item>

              <Form.Item name="to">
                <DatePicker className="w-full" />
              </Form.Item>
              <Form.Item>
                <Button loading={generating} type="primary" htmlType="submit" className="w-full">{t`Generate report`}</Button>
              </Form.Item>
            </Form>
            <JobList query={jobLogsQuery} />
          </>
        )}
      </Modal>
    </>
  );
}
const greenStyle = { textAlign: 'center', color: 'green', borderRight: '1px solid #f0f0f0' };

const generateGraphQuery: GraphQuery = (request, filter, sort, columns) => ({
  query: gql`
    query GetLoans ($first: Int, $offset: Int, $filter: LoanFilter, $sort: SortFilter) {
      loans (first: $first, offset: $offset, filter: $filter, sort: $sort) {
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
