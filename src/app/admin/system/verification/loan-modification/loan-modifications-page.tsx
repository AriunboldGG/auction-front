'use client';

import React, { useState } from 'react';
import { IoSettingsOutline } from 'react-icons/io5';
import { ICellRendererParams } from '@ag-grid-community/core';
import { InfoCircleOutlined } from '@ant-design/icons';
import { gql } from '@apollo/client';
import { t } from '@lingui/core/macro';
import { Button, Dropdown } from 'antd';

import { RenderWithdrawStatusForGrid } from '@/app/[locale]/backoffice/system/verification/loan-modification/components/enum_helper';
import LoanModificationGridFilter from '@/app/[locale]/backoffice/system/verification/loan-modification/components/LoanModificationGridFilter';
import WithDiffAmountModal from '@/app/[locale]/backoffice/system/verification/loan-modification/components/WithDiffAmountModal';
import { RenderStatusAsTagForGrid, RenderTypeAsTagForGrid } from '@/app/[locale]/merchant-web/disputes/components/enum_helper';
import GraphGrid, { GraphQuery } from '@/components/ag-grid/GraphGrid';
import PageHeader from '@/components/template/common/PageHeader';
import { LoanModification, LoanModificationModifyType, LoanModificationWithdrawStatus, SortDirection } from '@/gql/graphql';
import { formatGidToInt, formatMoney } from '@/utils/helper';
import { formatNumberWithSeparator } from '@/utils/helper/formatNumber';

export default function LoanModificationsPage() {
  const gridRef = React.useRef<GraphGrid>(null);
  const [totalRowCount, setTotalRowCount] = useState<number>(1);

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const parseResponse = (d: any) => {
    const rows = d.data?.loanModifications?.nodes;
    const total = d.data?.loanModifications.totalCount;
    setTotalRowCount(total);
    return { rows, total };
  };

  const [rowData, setRowData] = useState<LoanModification>();
  const [showModal, setShowModal] = useState(false);

  const renderPinnedColumn = ({ data }: { data: LoanModification }) => {
    const dropDownItems = [
      {
        label: <p>{t`See details`}</p>,
        icon: <InfoCircleOutlined size={14} />,
        key: 1,
        onClick: () => {
          setRowData(data);
          setShowModal(true);
        },
      },
    ];

    return (
      <div className="flex flex-row items-center gap-1">
        <Dropdown
          menu={{
            items: dropDownItems,
          }}
          trigger={['click']}
        >
          <Button type="text">
            <IoSettingsOutline color="blue" size={16} />
          </Button>
        </Dropdown>

        {formatGidToInt(data.id)}
      </div>
    );
  };

  return (
    <>
      <WithDiffAmountModal gridRef={gridRef} close={() => setShowModal(false)} data={rowData} visible={showModal} />

      <PageHeader title={t`Confirmed loan modifications`} />
      <p className="mb-4">{t`This changes are already applied to the loans directly`}</p>

      <LoanModificationGridFilter gridRef={gridRef} />

      <GraphGrid
        containerClass="mt-6"
        key="loan-modifications-grid"
        ref={gridRef}
        graphQuery={generateGraphQuery()}
        parseResponse={parseResponse}
        components={[renderPinnedColumn, RenderTypeAsTagForGrid, RenderStatusAsTagForGrid]}
        columnDefs={[
          {
            field: 'id',
            type: 'number',
            pinned: 'left',
            valueFormatter: ({ value }) => formatGidToInt(value).toString(),
            cellRenderer: renderPinnedColumn,
            headerName: t`ID`,
            floatingFilter: false,
            suppressHeaderMenuButton: true,
            suppressMovable: true,
            suppressAutoSize: true,
            flex: 1,
            minWidth: 100,
            maxWidth: 120,
            suppressSizeToFit: true,
            headerClass: 'text-center text-black-2 font-bold',
          },
          {
            field: 'number',
            type: 'text',
            headerName: t`Dispute ID`,
            floatingFilter: false,
            suppressHeaderMenuButton: true,
            suppressMovable: true,
            suppressAutoSize: true,
            flex: 1,
            minWidth: 120,
            maxWidth: 150,
            suppressSizeToFit: true,
            headerClass: 'text-center text-black-2 font-bold',
          },
          {
            field: 'loan.number',
            graph: 'loan {id number}',
            type: 'text',
            headerName: t`Purchase ID`,
            floatingFilter: false,
            suppressHeaderMenuButton: true,
            suppressMovable: true,
            suppressAutoSize: true,
            flex: 1,
            minWidth: 120,
            maxWidth: 150,
            suppressSizeToFit: true,
            headerClass: 'text-center text-black-2 font-bold',
          },
          {
            field: 'modifyType',
            type: 'text',
            cellRenderer: ({ value }: ICellRendererParams) => RenderTypeAsTagForGrid(value),
            headerName: t`Type`,
            filter: 'agSetColumnFilter',
            filterParams: {
              newRowsAction: 'keep',
              values: Object.keys(LoanModificationModifyType).map((key) => key.toLowerCase() as string),
            },
            floatingFilter: false,
            suppressHeaderMenuButton: true,
            suppressMovable: true,
            suppressAutoSize: true,
            flex: 1,
            minWidth: 120,
            maxWidth: 150,
            suppressSizeToFit: true,
            headerClass: 'text-center text-black-2 font-bold',
          },
          {
            field: 'description',
            type: 'text',
            headerName: t`Description`,
            filter: 'agTextColumnFilter',
            floatingFilter: false,
            suppressHeaderMenuButton: true,
            suppressMovable: true,
            suppressAutoSize: true,
            flex: 1,
            minWidth: 120,
            maxWidth: 150,
            suppressSizeToFit: true,
            headerClass: 'text-center text-black-2 font-bold',
          },
          {
            field: 'verification.preferences',
            graph: 'verification {preferences}',
            headerName: t`Previous amount`,
            valueFormatter: ({ value }) => formatMoney(value?.loan_amount),
            floatingFilter: false,
            suppressHeaderMenuButton: true,
            suppressMovable: true,
            suppressAutoSize: true,
            flex: 1,
            minWidth: 120,
            maxWidth: 150,
            suppressSizeToFit: true,
            headerClass: 'text-center text-black-2 font-bold',
          },
          {
            field: 'amount',
            type: ['number', 'money'],
            valueFormatter: ({ value }) => formatMoney(value),
            headerName: t`Amount`,
            filter: 'agNumberColumnFilter',
            floatingFilter: false,
            suppressHeaderMenuButton: true,
            suppressMovable: true,
            suppressAutoSize: true,
            flex: 1,
            minWidth: 120,
            maxWidth: 150,
            suppressSizeToFit: true,
            headerClass: 'text-center text-black-2 font-bold',
          },
          {
            field: 'user.fullName',
            graph: 'user {fullName}',
            headerName: t`User`,
            floatingFilter: false,
            suppressHeaderMenuButton: true,
            suppressMovable: true,
            suppressAutoSize: true,
            flex: 1,
            minWidth: 150,
            maxWidth: 250,
            suppressSizeToFit: true,
            headerClass: 'text-center text-black-2 font-bold',
          },
          {
            field: 'user.phone',
            graph: 'user {phone}',
            headerName: t`User phone`,
            valueFormatter: ({ value }) => formatNumberWithSeparator(value, 4, ' '),
            floatingFilter: false,
            suppressHeaderMenuButton: true,
            suppressMovable: true,
            suppressAutoSize: true,
            flex: 1,
            minWidth: 120,
            maxWidth: 150,
            suppressSizeToFit: true,
            headerClass: 'text-center text-black-2 font-bold',
          },
          {
            field: 'diffAmount',
            type: ['number', 'money'],
            valueFormatter: ({ value }) => formatMoney(value),
            headerName: t`Withdraw amount`,
            filter: 'agNumberColumnFilter',
            floatingFilter: false,
            suppressHeaderMenuButton: true,
            suppressMovable: true,
            suppressAutoSize: true,
            flex: 1,
            minWidth: 120,
            maxWidth: 150,
            suppressSizeToFit: true,
            headerClass: 'text-center text-black-2 font-bold',
          },
          {
            field: 'withdrawStatus',
            type: 'text',
            cellRenderer: ({ value }: ICellRendererParams) => RenderWithdrawStatusForGrid(value),
            headerName: t`Withdraw status`,
            filter: 'agSetColumnFilter',
            filterParams: {
              newRowsAction: 'keep',
              values: Object.keys(LoanModificationWithdrawStatus).map((key) => key.toLowerCase() as string),
            },
            floatingFilter: false,
            suppressHeaderMenuButton: true,
            suppressMovable: true,
            suppressAutoSize: true,
            flex: 1,
            minWidth: 120,
            maxWidth: 150,
            suppressSizeToFit: true,
            headerClass: 'text-center text-black-2 font-bold',
          },
          {
            field: 'store.name',
            graph: 'store {name}',
            headerName: t`Store`,
            floatingFilter: false,
            suppressHeaderMenuButton: true,
            suppressMovable: true,
            suppressAutoSize: true,
            flex: 1,
            minWidth: 150,
            maxWidth: 250,
            suppressSizeToFit: true,
            headerClass: 'text-center text-black-2 font-bold',
          },
          {
            field: 'merchant.name',
            graph: 'merchant {name}',
            headerName: t`Merchant`,
            floatingFilter: false,
            suppressHeaderMenuButton: true,
            suppressMovable: true,
            suppressAutoSize: true,
            flex: 1,
            minWidth: 150,
            maxWidth: 250,
            suppressSizeToFit: true,
            headerClass: 'text-center text-black-2 font-bold',
          },
          {
            field: 'createdAt',
            type: 'date',
            headerName: t`Created at`,
            filter: 'agDateColumnFilter',
            floatingFilter: false,
            suppressHeaderMenuButton: true,
            suppressMovable: true,
            suppressAutoSize: true,
            flex: 1,
            minWidth: 120,
            maxWidth: 150,
            suppressSizeToFit: true,
            headerClass: 'text-center text-black-2 font-bold',
          },
        ]}
        getRowId={(row) => row.data.id}
        cellSelection
        pagination={true}
        paginationPageSize={20}
        serverSideInitialRowCount={totalRowCount}
        blockLoadDebounceMillis={50}
        className="w-full"
        domLayout="autoHeight"
        style={{}} // overwriting default style
        noRowsOverlayComponent={() => {
          <div className="flex items-center justify-center">{t`No data`}</div>;
        }}
      />
    </>
  );
}

function generateGraphQuery(): GraphQuery {
  return (request, filter, sort, columns) => {
    if (!sort || Object.keys(sort).length === 0) {
      sort = { field: 'createdAt', direction: SortDirection.Desc };
    }

    return {
      query: gql`
        query GetLoanModifications($first: Int, $offset: Int, $filter: ModificationsFilter, $sort: SortFilter) {
          loanModifications(first: $first, offset: $offset, filter: $filter, sort: $sort) {
            totalCount
            nodes {
              id
              userId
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
    };
  };
}
