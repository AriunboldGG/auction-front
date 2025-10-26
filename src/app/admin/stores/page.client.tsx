'use client';
import React, { useRef } from 'react';
import { RiFileAddFill, RiFileExcel2Fill } from 'react-icons/ri';
import { ICellRendererParams } from '@ag-grid-community/core';
import { gql } from '@apollo/client';
import { t } from '@lingui/core/macro';
import { Button, message, Popconfirm, Tag } from 'antd';

import GraphGrid, { GraphQuery } from '@/components/ag-grid/GraphGrid';
import Link from '@/components/link';
import { useRouter } from '@/components/navigation';
import PageHeader from '@/components/template/common/PageHeader';
import { Contract, ContractStatus, SortDirection } from '@/gql/graphql';
import { useMerchantDeactiveMutation } from '@/gql/mutation/merchant/merchantRemove.generated';
import { formatGidToInt } from '@/utils/helper';

const generateGraphQuery: GraphQuery = (request, filter, sort, columns) => {
  if (!sort || Object.keys(sort).length === 0) {
    sort = { field: 'createdAt', direction: 'desc' as SortDirection };
  }
  return {
    query: gql`
    query GetStores ($first: Int, $offset: Int, $filter: StoreFilter, $sort: SortFilter) {
      stores (first: $first, offset: $offset, filter: $filter, sort: $sort) {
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
  };
};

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

export default function Merchants() {
  const router = useRouter();

  const [deactive, { loading: removing }] = useMerchantDeactiveMutation();
  const gridRef = useRef<GraphGrid>(null);
  const renderAction = (params: ICellRendererParams) => (
    <div className="flex flex-row items-center gap-2">
      <Link href={`/backoffice/update/${params.data.id}`}>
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

  // const renderFee = ({ value }: ICellRendererParams) => <Tag color="#28b463">{value}</Tag>;
  const renderSettlementDay = ({ value }: ICellRendererParams) => <Tag color="#7d3c98">{value}</Tag>;
  // const renderId = ({ data }: ICellRendererParams) => (
  //   <span>
  //     <Link href={`/backoffice/stores/update/${data.id}`}>
  //       <Button type="dashed" danger size="small">
  //         {formatGidToInt(data.id)}
  //       </Button>
  //     </Link>
  //   </span>
  // );
  const onClickExport = () => {
    gridRef.current!.api.exportDataAsExcel({
      fileName: 'stores.xlsx',
      sheetName: 'StorePay',
    });
  };

  const renderCategory = ({ value }: ICellRendererParams) => <Tag color="geekblue">{value}</Tag>;
  return (
    <>
      <PageHeader
        title={t`Stores`}
        rightSection={
          <div className="flex flex-row gap-2">
            <Button icon={<RiFileAddFill />} onClick={() => router.push('/backoffice/stores/add')} type="primary">
              {t`Add store`}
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
      <GraphGrid
        ref={gridRef}
        graphQuery={generateGraphQuery}
        pagination={false}
        colState="store_list.all"
        rowHeight={40}
        parseResponse={(d) => ({ rows: d.data?.stores?.nodes, total: d.data?.stores.totalCount })}
        components={[renderStatus, renderAction, renderContract, renderSettlementDay, renderCategory]}
        columnDefs={[
          {
            field: 'id',
            headerName: t`ID`,
            width: 80,
            type: 'id',
            cellRendererParams: { link: ({ id }) => `/backoffice/stores/update/${id}` },
            cellStyle: { fontWeight: 'bold' },
          },
          {
            field: 'merchant.id',
            headerName: t`Merch ID`,
            graph: 'merchant {id}',
            type: 'id',
            hide: true,
            valueFormatter: (params) => formatGidToInt(params.value).toString(),
          },
          {
            field: 'name',
            headerName: t`Name`,
          },

          {
            field: 'merchant.name',
            headerName: t`Merchant name`,
            graph: 'merchant {name id}',
            filter: false,
          },
          {
            field: 'merchant.storesCount',
            headerName: t`Total stores`,
            graph: 'merchant {id storesCount}',
            filter: false,
          },

          {
            field: 'register',
            headerName: t`Register ID`,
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
          },
          {
            field: 'feePercent',
            headerName: t`Fee`,
            type: 'number',
            valueFormatter: (params) => `${params.value}%`,
          },
          {
            field: 'settlementDay',
            headerName: t`Settlement day`,
            type: 'number',
          },
          {
            field: 'contractType',
            headerName: t`Contract type`,
            cellRenderer: renderContract,
            filter: 'agSetColumnFilter',
            filterParams: {
              newRowsAction: 'keep',
              values: Object.keys(Contract).map((value) => value.toLowerCase() as string),
            },
          },
          {
            field: 'contractNumber',
            headerName: t`Contract number`,
            cellStyle: { fontWeight: 'bold' },
          },
          {
            field: 'category.name',
            graph: 'category {id name}',
            filter: false,
            cellRenderer: renderCategory,
            headerName: t`Category`,
          },
          {
            field: 'bankAccount.bank.name',
            headerName: t`Bank`,
            graph: 'bankAccount {bank {name}}',
          },
          {
            field: 'bankAccount.number',
            headerName: t`Bank account`,
            graph: 'bankAccount {number}',
          },
          {
            field: 'bankAccount.name',
            headerName: t`Bank account name`,
            graph: 'bankAccount {name}',
          },
          {
            field: 'createdAt',
            headerName: t`Created date`,
            type: 'date',
          },
        ]}
        getRowId={(row) => row.data.id}
        cellSelection
        serverSideInitialRowCount={1}
        blockLoadDebounceMillis={50}
      />
    </>
  );
}
