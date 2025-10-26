'use client';

import React, { useRef } from 'react';
import { RiFileAddFill, RiFileExcel2Fill } from 'react-icons/ri';
import { ICellRendererParams } from '@ag-grid-community/core';
import { gql } from '@apollo/client';
import { t } from '@lingui/core/macro';
import { Button, message, Popconfirm, Tag, TreeSelect } from 'antd';

import { renderSettlementTransferType } from '@/app/[locale]/backoffice/merchants/components/enumHelper';
import GraphGrid, { GraphQuery } from '@/components/ag-grid/GraphGrid';
import Link from '@/components/link';
import { useRouter } from '@/components/navigation';
import PageHeader from '@/components/template/common/PageHeader';
import { Contract, ContractStatus, SettlementTransferType } from '@/gql/graphql';
import { useMerchantDeactiveMutation } from '@/gql/mutation/merchant/merchantRemove.generated';
import { useGetCategoriesTreeQuery } from '@/gql/query/category/categoriesTree.generated';

const generateGraphQuery: GraphQuery = (request, filter, sort, columns) => ({
  query: gql`
    query GetMerchants ($first: Int, $offset: Int, $filter: MerchantFilter, $sort: SortFilter) {
      merchants (first: $first, offset: $offset, filter: $filter, sort: $sort) {
        totalCount
        nodes {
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

export default function Merchants() {
  const router = useRouter();
  const [deactive, { loading: removing }] = useMerchantDeactiveMutation();
  const gridRef = useRef<GraphGrid>(null);
  const renderAction = (params: ICellRendererParams) => (
    <div className="flex flex-row items-center gap-2">
      <Link href={`/backoffice/merchants/detail/${params.data.id}`}>
        <Button type="dashed" size="small">
          {t`Detail`}{' '}
        </Button>
      </Link>
      <Link href={`/backoffice/merchants/update/${params.data.id}`}>
        <Button type="primary" size="small">
          {t`Edit`}{' '}
        </Button>
      </Link>
      <Popconfirm
        title={t`Are you sure to delete this line?`}
        onConfirm={() =>
          deactive({ variables: { id: params.data.id } }).then(() => {
            message.success(`Deactivated merchant. ID:"${params.data.id}"!`);
          })
        }
        okType="danger"
        okText={t`Remove`}
      >
        <Button danger loading={removing} size="small">
          {t`Delete`}
        </Button>
      </Popconfirm>
    </div>
  );
  const renderStatus = ({ value }: ICellRendererParams) => {
    switch (value) {
      case ContractStatus.Active:
        return <Tag color="#28b463">{t`Active`}</Tag>;
      case ContractStatus.Inactive:
        return <Tag color="#e74c3c">{t`Inactive`}</Tag>;
      default:
        return <Tag>{t`Unknown`}</Tag>;
    }
  };

  const renderContract = ({ value }: ICellRendererParams) => {
    switch (value) {
      case Contract.Company:
        return <Tag color="geekblue-inverse">{t`Company`}</Tag>;
      case Contract.Individual:
        return <Tag color="#d35400">{t`Individual`}</Tag>;
      default:
        return <Tag>{t`Unknown`}</Tag>;
    }
  };
  const renderCategory = ({ value }: ICellRendererParams) => <Tag color="geekblue">{value}</Tag>;
  // const renderFee = ({ value }: ICellRendererParams) => <Tag color="#28b463">{value}</Tag>;
  const renderSettlementDay = ({ value }: ICellRendererParams) => <Tag color="#7d3c98">{value}</Tag>;
  // const renderId = ({ data }: ICellRendererParams) => (
  //   <span>
  //     <Link href={`/backoffice/merchants/detail/${data.id}`}>
  //       <Button type="dashed" danger size="small">
  //         {formatGidToInt(data.id)}
  //       </Button>
  //     </Link>
  //   </span>
  // );

  const { data: categoryTreeData, loading: categoryTreeLoading } = useGetCategoriesTreeQuery();

  const onCategoryChange = (categoryIds: string[]) => {
    const filterModel = gridRef.current?.api.getFilterModel();
    const newModel = {
      filterType: 'text',
      type: 'inList',
      filter: categoryIds,
    };
    gridRef.current?.api.setFilterModel({
      ...filterModel,
      categoryId: newModel,
    });
    gridRef.current?.api.onFilterChanged();
  };

  const filterTreeNode = (inputValue: string, treeNode: any) => treeNode.title.toLowerCase().includes(inputValue.toLowerCase());

  const categoryFilter = () => (
    <TreeSelect
      showCheckedStrategy={TreeSelect.SHOW_PARENT}
      showSearch
      allowClear
      autoClearSearchValue
      multiple
      treeCheckable
      treeDefaultExpandAll
      size="large"
      className="w-full"
      placeholder={t`Search by category`}
      dropdownStyle={{ height: 'auto', overflow: 'auto' }}
      style={{ width: '100%' }}
      filterTreeNode={filterTreeNode}
      loading={categoryTreeLoading}
      fieldNames={{ label: 'title', value: 'key', children: 'children' }}
      onChange={onCategoryChange}
      treeData={categoryTreeData?.categoriesTree}
    />
  );

  const onClickExport = () => {
    gridRef.current!.api.exportDataAsExcel({
      fileName: 'Merchants.xlsx',
      sheetName: 'StorePay',
    });
  };
  return (
    <>
      <PageHeader
        title={t`Merchants`}
        rightSection={
          <div className="flex flex-row gap-2">
            <Button icon={<RiFileAddFill />} onClick={() => router.push('/backoffice/merchants/add')} type="primary">
              {t`Add merchant`}
            </Button>
            <div className="flex w-full gap-2 md:w-1/2">
              <Button
                type="dashed"
                onClick={() => onClickExport()}
                style={{
                  backgroundColor: '#38a169',
                  color: '#ffffff',
                  borderColor: '#38a169',
                }}
                icon={<RiFileExcel2Fill color="white" />}
              >
                {t`Download`}
              </Button>
            </div>
          </div>
        }
      />
      {/*<Search gridRef={gridRef} />*/}
      <div className="mb-5" style={{ width: '30%' }}>
        {categoryFilter()}
      </div>

      <GraphGrid
        ref={gridRef}
        colState="merchant_list.all"
        rowHeight={40}
        graphQuery={generateGraphQuery}
        parseResponse={(d) => ({ rows: d.data?.merchants?.nodes, total: d.data?.merchants.totalCount })}
        components={[renderStatus, renderAction, renderContract, renderSettlementDay, renderCategory]}
        columnDefs={[
          {
            field: 'id',
            headerName: t`ID`,
            type: 'id',
            width: 80,
            cellStyle: { fontWeight: 'bold' },
            cellRendererParams: { link: ({ id }) => `/backoffice/merchants/detail/${id}` },
          },
          {
            field: 'name',
            headerName: t`Name`,
            flex: 1,
          },
          {
            field: 'register',
            headerName: t`Register ID`,
            flex: 1,
            cellStyle: { fontWeight: 'bold' },
          },

          {
            field: 'categoryId',
            type: 'text',
            filter: 'agTextColumnFilter',
            hide: true,
          },
          {
            field: 'category.name',
            graph: 'category {name}',
            type: 'text',
            filter: false,
            sortable: false,
            width: 200,
            cellRenderer: renderCategory,
            headerName: t`Category`,
            flex: 1,
          },

          {
            field: 'feePercent',
            headerName: t`Fee`,
            type: 'number',
            width: 100,
            valueFormatter: (params) => `${params.value}%`,
          },
          {
            headerName: t`Settlement transfer type`,
            field: 'settlementTransferType',
            filter: 'agSetColumnFilter',
            cellRenderer: ({ value }) => renderSettlementTransferType(value),
            filterParams: {
              newRowsAction: 'keep',
              values: Object.keys(SettlementTransferType).map((value) => value.toLowerCase() as string),
            },
            flex: 1,
          },
          {
            field: 'settlementDay',
            headerName: t`Settlement day`,
            type: 'number',
            // cellRenderer: renderSettlementDay,
          },
          {
            field: 'contractType',
            headerName: t`Contract type`,
            flex: 1,
            cellRenderer: renderContract,
            filter: 'agSetColumnFilter',
            filterParams: {
              newRowsAction: 'keep',
              values: Object.keys(Contract).map((value) => value.toLowerCase() as string),
            },
          },
          {
            field: 'storesCount',
            headerName: t`Total stores`,
            flex: 1,
            cellStyle: { fontWeight: 'bold' },
            filter: false,
            // valueFormatter: (params) => `${params.value} ${t`Stores`}`,
          },
          {
            field: 'contractNumber',
            headerName: t`Contract number`,
            flex: 1,
            cellStyle: { fontWeight: 'bold' },
          },
          {
            field: 'contractStatus',
            headerName: t`Status`,
            cellRenderer: renderStatus,
            filter: 'agSetColumnFilter',
            filterParams: {
              newRowsAction: 'keep',
              values: Object.keys(ContractStatus).map((value) => value.toLowerCase() as string),
            },
            flex: 1,
          },
          {
            field: 'createdAt',
            headerName: t`Created date`,
            type: 'date',
            flex: 1,
          },
        ]}
        getRowId={(row) => row.data.id}
        cellSelection
        serverSideInitialRowCount={1}
        pagination={true}
        paginationPageSize={20}
        domLayout="autoHeight"
        className="w-full"
        style={{}}
        blockLoadDebounceMillis={50}
      />
    </>
  );
}
