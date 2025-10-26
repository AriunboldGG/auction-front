'use client';

import React from 'react';
import { FaRotateRight } from 'react-icons/fa6';
import { RiFileExcel2Fill } from 'react-icons/ri';
import { ICellRendererParams, SetFilterValuesFuncParams } from '@ag-grid-community/core';
import { gql } from '@apollo/client';
import { t } from '@lingui/core/macro';
import { Button, DatePicker, Form, Modal, Select } from 'antd';
import dayjs from 'dayjs';

import {
  cellRenderLoanStatus,
  cellRenderPenalty,
  cellRenderQuality,
} from '@/app/[locale]/backoffice/loans/components/cellRenderer';
import LoanDetailModal from '@/app/[locale]/backoffice/loans/components/loanDetail';
import GraphGrid, { GraphQuery } from '@/components/ag-grid/GraphGrid';
import { JobList } from '@/components/display/job/JobList';
import { useReportGenerate } from '@/components/display/job/useReportGenerate';
import PageHeader from '@/components/template/common/PageHeader';
import { LoanQuality, LoanStatus } from '@/gql/graphql';
import { useJobLogsQuery } from '@/gql/query/jobs/jobs.generated';
import { useGetLoanProductsLazyQuery } from '@/gql/query/loanProducts/loanProducts.generated';

export default function LoanProducts() {
  const [loanId, setLoanId] = React.useState<string | undefined>(undefined);
  const gridRef = React.useRef<GraphGrid>(null);

  const [fetchLoanProducts] = useGetLoanProductsLazyQuery();

  // const [loadingD, setLoadingD] = React.useState(false);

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

  const renderPinnedColumn = ({ data }: ICellRendererParams) => (
    <div className="flex flex-row items-center gap-2">
      <span className="cursor-pointer text-primary" onClick={() => setLoanId(data.id)}>
        {data.number}
      </span>
    </div>
  );

  return (
    <>
      <PageHeader
        title={t`Loan balance report`}
        rightSection={
          <div className="flex flex-row gap-2">
            <ExportBtn />
            <Button
              type="primary"
              icon={<FaRotateRight />}
              onClick={() => gridRef.current?.api.refreshServerSide({ purge: true })}
            />
            {/*<ExportBtn />*/}
          </div>
        }
      />
      <GraphGrid
        ref={gridRef}
        graphQuery={generateGraphQuery}
        parseResponse={(d) => ({ rows: d.data?.loans?.nodes, total: d.data?.loans.totalCount })}
        pagination={true}
        colState="loan_reports_1.all"
        rowHeight={40}
        paginationPageSize={20}
        paginationPageSizeSelector={true}
        columnDefs={[
          {
            field: 'id',
            headerName: t`Loan ID`,
            type: ['gid', 'bold'],
            filterParams: { defaultOption: 'equals' },
          },
          {
            field: 'number',
            headerName: t`Number`,
            width: 200,
            type: 'bold',
            cellRenderer: renderPinnedColumn,
            filterParams: { defaultOption: 'equals' },
          },
          {
            field: 'status',
            headerName: t`Status`,
            type: 'text',
            filter: false,
            cellRenderer: cellRenderLoanStatus,
            filterParams: {
              newRowsAction: 'keep',
              width: 50,
              values: Object.keys(LoanStatus).map((key) => key.toLowerCase()),
            },
          },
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
          },

          { headerName: t`Total Amount`, field: 'totalAmount', type: ['number', 'mnt', 'bold'], filter: false },
          { field: 'amount', type: ['number', 'mnt', 'bold'], headerName: t`Loan Amount` },
          { field: 'user.phone', graph: 'user {id, phone}', headerName: t`Phone`, filterParams: { defaultOption: 'contains' } },
          { field: 'user.shortName', filter: false, graph: 'user {id, shortName}', headerName: t`Short name`, type: 'bold' },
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
              values: (params: SetFilterValuesFuncParams) =>
                fetchLoanProducts().then((r) => params.success(r?.data?.loanProducts.nodes.map((p) => p.name) || [])),
            },
            cellStyle: { fontSize: '14px', color: 'black', fontWeight: 'bold' },
          },
          {
            field: 'balance',
            filter: false,
            sortable: false,
            type: ['number', 'mnt'],
            headerName: t`Loan Balance`,
            cellStyle: { fontSize: '14px' },
          },
          {
            field: 'totalPaidAmount',
            type: ['number', 'mnt'],
            filter: false,
            headerName: t`Loan paid Amount`,
            cellStyle: { fontSize: '14px', color: 'green' },
          },
          {
            field: 'totalUnpaidBalance',
            filter: false,
            type: ['number', 'mnt'],
            headerName: t`Total balance`,
            cellStyle: { fontSize: '14px', color: 'red' },
          },

          {
            field: 'totalPenalty',
            filter: false,
            type: ['number', 'mnt'],
            headerName: t`Total penalty`,
            cellDataType: 'number',
            cellRenderer: cellRenderPenalty,
          },
          {
            field: 'totalPaidPenalty',
            filter: false,
            type: ['number', 'mnt'],
            headerName: t`Paid penalty`,
            cellDataType: 'number',
            cellStyle: { fontSize: '14px', color: 'green' },
          },
          {
            field: 'totalUnpaidPenalty',
            filter: false,
            type: ['number', 'mnt'],
            headerName: t`Unpaid penalty`,
            cellStyle: { fontSize: '14px', color: 'red' },
            cellDataType: 'number',
          },
          { field: 'difAmount', filter: false, type: ['number', 'mnt'], headerName: t`Cash amount` },
          {
            field: 'preferences',
            headerName: t`overdue_count`,
            cellStyle: { fontSize: '14px', color: 'red' },
            filter: false,
            cellRenderer: ({ value }: ICellRendererParams) => value?.overdue_count ?? 'N/A', // Default to 'N/A' if the value is missing
          },

          { field: 'store.name', graph: 'store {name}', headerName: t`Store` },
          { field: 'merchant.name', graph: 'merchant {name}', headerName: t`Merchant` },
          { field: 'description', headerName: t`Description` },
          {
            field: 'store.contractType',
            type: 'text',
            graph: 'store {id contractType}',
            headerName: t`Contract type`,
            hide: true,
          },
          { field: 'startDate', type: ['date', 'bold'], headerName: t`Start date` },
          { field: 'endDate', type: ['date', 'bold'], headerName: t`End date` },
          {
            field: 'confirmedAt',
            type: ['date'],
            headerName: t`Confirmed date`,
            cellStyle: { textAlign: 'center', color: 'green', fontWeight: 'bold', borderRight: '1px solid #f0f0f0' },
          },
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
    variables: { filter: { jobType: { eq: 'Reporting::Xls::LoanBalance' } }, first: 5 },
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
              onFinish={(params) => generate({ variables: { input: { params, template: 'balance' } } })}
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
    filter: { ...filter, status: { eq: 'active' } },
    sort: sort,
  },
  fetchPolicy: 'network-only',
});
