'use client';

import React, { useRef, useState } from 'react';
import { IoSettingsOutline } from 'react-icons/io5';
import { MdOutlineFileDownload } from 'react-icons/md';
import { ICellRendererParams } from '@ag-grid-community/core';
import { InfoCircleOutlined } from '@ant-design/icons';
import { gql } from '@apollo/client';
import { t } from '@lingui/core/macro';
import { Button, Dropdown } from 'antd';

import RequestConfirmModal from '@/app/[locale]/backoffice/system/verification/loan-modification/components/RequestConfirmModal';
import { SelectMerchant } from '@/app/[locale]/backoffice/transaction-history/components/SelectMerchant';
import { SelectStoreByMerchant } from '@/app/[locale]/backoffice/transaction-history/components/SelectStoreByMerchant';
import { RenderStatusAsTagForGrid, RenderTypeAsTagForGrid } from '@/app/[locale]/merchant-web/disputes/components/enum_helper';
import GraphGrid, { GraphQuery } from '@/components/ag-grid/GraphGrid';
import PageHeader from '@/components/template/common/PageHeader';
import { LoanModificationVerification, SortDirection, VerificationStatus } from '@/gql/graphql';
import { formatGidToInt, formatGidToIntCustom, formatMoney } from '@/utils/helper';
import { formatNumberWithSeparator } from '@/utils/helper/formatNumber';

export default function LoanChangeRequestsPage() {
  const gridRef = useRef<GraphGrid>(null);
  const [rowData, setRowData] = useState<LoanModificationVerification>();
  const [showModal, setShowModal] = useState(false);

  const [merchantId, setMerchantId] = useState<string>();
  // const [storeId, setStoreId] = useState<string>();

  const onClickExport = () => {
    gridRef?.current?.api?.exportDataAsExcel({
      fileName: `backoffice_storepay_loan_change_requests_report_${new Date().toLocaleString()}.xlsx`,
      sheetName: 'backoffice_storepay_loan_change_requests',
    });
  };

  const renderPinnedColumn = ({ data, value }: { data: LoanModificationVerification; value: number }) => {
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
            {value}
          </Button>
        </Dropdown>
      </div>
    );
  };

  return (
    <>
      <RequestConfirmModal gridRef={gridRef} close={() => setShowModal(false)} data={rowData!} visible={showModal} />

      <PageHeader title={t`Loan modification requests`} />

      <Button
        size="large"
        className="mb-4 flex items-center border-primary bg-white px-5 text-sm font-bold text-primary"
        onClick={() => onClickExport()}
      >
        <span className="mr-2.5">
          <MdOutlineFileDownload size={24} />
        </span>
        {t`Export as xlsx`}
      </Button>

      <SelectMerchant
        placeholder={t`Select merchant`}
        onSelectItem={(selectedMerchantId) => {
          setMerchantId(selectedMerchantId);
          const filterModel = gridRef.current?.api.getFilterModel();
          const setMerchant = {
            filterType: 'text',
            type: 'equals',
            filter: formatGidToInt(selectedMerchantId),
          };

          gridRef.current?.api.setFilterModel({
            ...filterModel,
            loanMerchantId: setMerchant,
          });
          gridRef.current?.api.onFilterChanged();
        }}
      />

      <br />
      <br />

      <h3 className="mb-2">{t`Select merchant store`}</h3>
      {merchantId && (
        <SelectStoreByMerchant
          placeholder={t`Select merchant store`}
          merchantId={merchantId}
          onSelectItem={(selectedStore) => {
            // setStoreId(selectedStore);
            const filterModel = gridRef.current?.api.getFilterModel();
            const setMerchantStoreId = {
              filterType: 'text',
              type: 'equals',
              filter: formatGidToInt(selectedStore),
            };

            gridRef.current?.api.setFilterModel({
              ...filterModel,
              loanStoreId: setMerchantStoreId,
            });
            gridRef.current?.api.onFilterChanged();
          }}
        />
      )}
      <br />
      <br />

      <GraphGrid
        ref={gridRef}
        graphQuery={generateGraphQuery}
        components={[renderPinnedColumn]}
        parseResponse={(d) => ({
          rows: d.data?.loanModifyVerifications?.nodes,
          total: d.data?.loanModifyVerifications.totalCount,
        })}
        columnDefs={[
          {
            field: 'id',
            headerName: t`ID`,
            type: 'number',
            cellRenderer: renderPinnedColumn,
            flex: 1,
            minWidth: 100,
            maxWidth: 150,
            valueGetter: ({ data }) => formatGidToIntCustom(data?.id),
          },
          {
            field: 'number',
            headerName: t`Number`,
            type: 'text',
            flex: 1,
            minWidth: 120,
            maxWidth: 150,
          },
          {
            field: 'status',
            headerName: t`Status`,
            filter: 'agSetColumnFilter',
            filterParams: {
              newRowsAction: 'keep',
              values: Object.keys(VerificationStatus).map((value) => value.toLowerCase() as string),
            },
            cellRenderer: ({ value }) => RenderStatusAsTagForGrid(value),
            type: 'text',
            flex: 1,
            minWidth: 120,
            maxWidth: 150,
          },
          {
            field: 'preferences',
            colId: 'targetId',
            valueFormatter: ({ value }) => value?.loan_id,
            valueGetter: ({ data }) => data?.preferences?.loan_id,
            headerName: t`Loan ID`,
            sortable: false,
            type: 'number',
            flex: 1,
            minWidth: 120,
            maxWidth: 150,
          },
          {
            field: 'preferences',
            headerName: t`Loan number`,
            sortable: false,
            type: 'text',
            colId: 'loanNumber',
            valueGetter: ({ data }) => data?.preferences?.loan_number,
            valueFormatter: ({ value }) => value?.loan_number,
            flex: 1,
            minWidth: 120,
            maxWidth: 150,
          },
          {
            field: 'preferences',
            colId: 'loan_amount',
            valueGetter: ({ data }) => data?.preferences?.loan_amount,
            valueFormatter: ({ value }) => formatMoney(value),
            headerName: t`Loan amount`,
            filter: false,
            sortable: false,
            type: 'number',
            flex: 1,
            minWidth: 120,
            maxWidth: 150,
          },
          {
            field: 'preferences',
            headerName: t`Changing amount`,
            sortable: false,
            filter: false,
            valueGetter: ({ data }) => data?.preferences?.loan_amount,
            valueFormatter: ({ value }) => formatMoney(value),
            flex: 1,
            minWidth: 120,
            maxWidth: 150,
          },
          {
            field: 'preferences',
            headerName: t`Modification type`,
            sortable: false,
            filter: false,
            valueGetter: ({ data }) => data?.preferences?.modify_type,
            cellRenderer: ({ value }: ICellRendererParams) => RenderTypeAsTagForGrid(value),
            flex: 1,
            minWidth: 120,
            maxWidth: 150,
          },
          {
            field: 'preferences',
            headerName: t`Description`,
            sortable: false,
            filter: false,
            valueGetter: ({ data }) => data?.preferences?.description,
            flex: 1,
            minWidth: 120,
            maxWidth: 150,
          },
          {
            field: 'preferences',
            headerName: t`Reason`,
            sortable: false,
            filter: false,
            valueGetter: ({ data }) => data?.preferences?.request_reason,
            flex: 1,
            minWidth: 120,
            maxWidth: 150,
          },
          {
            field: 'preferences',
            headerName: t`Store id`,
            sortable: false,
            type: 'text',
            colId: 'loanStoreId',
            valueGetter: ({ data }) => data?.preferences?.store_name,
            flex: 1,
            minWidth: 200,
            maxWidth: 300,
          },
          {
            field: 'preferences',
            headerName: t`Merchant`,
            sortable: false,
            type: 'text',
            colId: 'loanMerchantId',
            valueGetter: ({ data }) => data?.preferences?.merchant_name,
            flex: 1,
            minWidth: 150,
            maxWidth: 250,
          },
          {
            field: 'preferences',
            headerName: t`Purchase date`,
            sortable: false,
            filter: false,
            valueGetter: ({ data }) => data?.preferences?.purchase_date,
            flex: 1,
            minWidth: 130,
            maxWidth: 150,
          },
          {
            field: 'createdAt',
            headerName: t`Requested at`,
            type: 'date',
            sortable: true,
            sort: 'desc',
            flex: 1,
            minWidth: 130,
            maxWidth: 150,
          },
          {
            field: 'requester.fullName',
            headerName: t`Requester name`,
            graph: 'requester {id fullName phone}',
            valueGetter: ({ data }) => data?.requester?.fullName,
            type: 'text',
            flex: 1,
            minWidth: 150,
            maxWidth: 250,
          },
          {
            field: 'requester.phone',
            headerName: t`Requester phone`,
            graph: 'requester {id fullName phone}',
            valueGetter: ({ data }) => data?.requester?.phone,
            valueFormatter: ({ value }) => formatNumberWithSeparator(value, 4, ' '),
            type: 'text',
            flex: 1,
            minWidth: 120,
            maxWidth: 150,
          },
          {
            field: 'responder.fullName',
            headerName: t`Responder name`,
            graph: 'responder {id fullName phone email}',
            valueGetter: ({ data }) => data?.responder?.phone,
            type: 'text',
            flex: 1,
            minWidth: 150,
            maxWidth: 250,
          },
          {
            field: 'responder.email',
            headerName: t`Responder email`,
            graph: 'responder {id fullName phone email}',
            valueGetter: ({ data }) => data?.responder?.email,
            type: 'text',
            flex: 1,
            minWidth: 150,
            maxWidth: 250,
          },
          {
            field: 'responder.phone',
            headerName: t`Responder phone`,
            graph: 'responder {id fullName phone}',
            type: 'text',
            valueGetter: ({ data }) => data?.responder?.phone,
            valueFormatter: ({ value }) => formatNumberWithSeparator(value, 4, ' '),
            flex: 1,
            minWidth: 120,
            maxWidth: 150,
          },
          {
            field: 'respondAt',
            headerName: t`Responded at`,
            type: 'date',
            flex: 1,
            minWidth: 130,
            maxWidth: 150,
          },
        ]}
        getRowId={(row) => row.data.id}
        cellSelection
        serverSideInitialRowCount={1}
        blockLoadDebounceMillis={50}
        domLayout="autoHeight"
        style={{}}
        autoSizeStrategy={{ type: 'fitGridWidth' }}
      />
    </>
  );
}

/* eslint-disable arrow-body-style */
const generateGraphQuery: GraphQuery = (request, filter, sort, columns) => {
  if (!sort || Object.keys(sort).length === 0) {
    sort = { field: 'createdAt', direction: SortDirection.Desc };
  }

  return {
    query: gql`
      query GetVerifications ($first: Int, $offset: Int, $filter: LoanModificationVerificationFilter, $sort: SortFilter) {
        loanModifyVerifications (first: $first, offset: $offset, filter: $filter, sort: $sort) {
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
  };
};
