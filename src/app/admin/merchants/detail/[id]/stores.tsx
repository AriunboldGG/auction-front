import React from 'react';
import { FiEyeOff } from 'react-icons/fi';
import { LuEye } from 'react-icons/lu';
import { RiFileAddFill } from 'react-icons/ri';
import { ICellRendererParams } from '@ag-grid-community/core';
import { gql } from '@apollo/client';
import { t } from '@lingui/core/macro';
import { Button, Tag } from 'antd';

import { renderContractStatus, renderSettlementTransferType } from '@/app/[locale]/backoffice/merchants/components/enumHelper';
import GraphGrid, { GraphQuery } from '@/components/ag-grid/GraphGrid';
import Link from '@/components/link';
import { useRouter } from '@/components/navigation';
import Panel from '@/components/template/common/Panel';
import { Contract, ContractStatus, SettlementTransferType } from '@/gql/graphql';
import { formatGidToInt } from '@/utils/helper';

type StoresProps = {
  merchantId: string;
};

const renderBankAccount = ({ value }: ICellRendererParams) => <Tag color="geekblue-inverse">{value}</Tag>;
// const renderStoreId = (params: ICellRendererParams) => formatGidToInt(params.data.id);
const renderId = ({ data }: ICellRendererParams) => (
  <span>
    <Link href={`/backoffice/stores/update/${data.id}?referer=merchant`}>
      <Button type="dashed" danger size="small">
        {formatGidToInt(data.id)}
      </Button>
    </Link>
  </span>
);
// const renderId = (params: ICellRendererParams) => (
//   <div className="flex flex-row items-center gap-2">
//     <Link href={`/backoffice/stores/update/${params.data.id}`}>{t`Edit`}</Link>
//     <Link href={`/backoffice/stores/detail/${params.data.id}`}>{t`Detail`}</Link>
//   </div>
// );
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

const renderContractUrl = ({ data }: ICellRendererParams) => (
  <div className="flex items-center gap-2">
    {data?.contract?.url ? <LuEye color="blue" /> : <FiEyeOff color="red" />}
    <p
      className="cursor-pointer font-bold text-primary"
      // onClick={() => (data?.contract?.url ? setShowContract(true) : false)}
    >
      {data?.contractNumber}
    </p>
  </div>
);

export default function Stores({ merchantId }: StoresProps) {
  // const [showContract, setShowContract] = React.useState(false);
  const router = useRouter();
  return (
    <Panel
      hasHeader
      hasBodyPadding={false}
      headerRight={
        <Button icon={<RiFileAddFill />} onClick={() => router.push('/backoffice/stores/add')} type="primary">
          {t`Add store`}
        </Button>
      }
    >
      <GraphGrid
        pagination={false}
        colState="merchant_stores.all"
        rowHeight={40}
        graphQuery={generateGraphQuery(merchantId)}
        // parseResponse={(d) => ({ rows: d.data?.stores?.nodes, total: d.data?.stores.totalCount })}
        parseResponse={(d) => ({ rows: d.data?.stores?.nodes, total: d.data?.stores.totalCount })}
        columnDefs={[
          {
            headerName: 'No',
            valueGetter: 'node.rowIndex + 1',
            width: 80,
            filter: false,
          },
          {
            field: 'id',
            headerName: `${t`Store`} ID`,
            type: 'id',
            cellRenderer: renderId,
            sortable: false,
          },
          {
            field: 'name',
            headerName: t`Name`,
            flex: 1,
          },
          {
            field: 'register',
            headerName: t`Register ID`,
            cellStyle: { fontWeight: 'bold' },
            flex: 1,
          },
          {
            field: 'contractNumber',
            headerName: t`Contract number`,
            flex: 1,
            cellRenderer: renderContractUrl,
            cellStyle: { fontWeight: 'bold' },
          },
          {
            field: 'feePercent',
            headerName: t`Fee`,
            width: 100,
            valueFormatter: (params) => `${params.value}%`,
            type: 'number',
          },
          {
            field: 'settlementDay',
            headerName: t`Settlement day`,
            type: 'number',
            width: 100,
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
            field: 'bankAccount.bank.name',
            headerName: t`bank name`,
            flex: 1,
            graph: 'bankAccount {bank {name}}',
            cellStyle: { fontWeight: 'bold' },
            filter: false,
            cellRenderer: renderBankAccount,
          },
          {
            field: 'bankAccount.name',
            headerName: t`Bank account name`,
            flex: 1,
            // cellRenderer: renderBankAccount,
          },
          {
            field: 'bankAccount.number',
            headerName: t`Bank account number`,
            flex: 1,
            cellStyle: { fontWeight: 'bold' },
          },

          {
            field: 'contractStatus',
            headerName: t`Status`,
            cellRenderer: (params) => renderContractStatus(params.value),
            flex: 1,
            filter: 'agSetColumnFilter',
            filterParams: {
              newRowsAction: 'keep',
              values: Object.keys(ContractStatus).map((value) => value.toLowerCase() as string),
            },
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
          // {
          //   field: 'contractEndDate',
          //   headerName: t`Contract end date`,
          //   type: 'date',
          //   flex: 1,
          // },
          // {
          //   field: 'phone',
          //   headerName: t`Phone`,
          //   flex: 1,
          // },
          // {
          //   field: 'email',
          //   headerName: t`Email`,
          //   flex: 1,
          // },
          // {
          //   field: '',
          //   cellRenderer: renderId,
          //   filter: false,
          //   sortable: false,
          //   pinned: 'right',
          //   flex: 1,
          // },
        ]}
        getRowId={(row) => row.data.id}
        cellSelection
        serverSideInitialRowCount={1}
        blockLoadDebounceMillis={50}
      />
    </Panel>
  );
}

function generateGraphQuery(merchantId: string): GraphQuery {
  return (request, filter, sort) => {
    const filterWithMerchantId = { ...filter, merchantId: { eq: formatGidToInt(merchantId) } };
    return {
      query: gql`
        query GetStoresByMerchantId($first: Int, $offset: Int, $filter: StoreFilter) {
          stores(first: $first, offset: $offset, filter: $filter) {
            totalCount
            nodes {
              id
              name
              register
              contractNumber
              feePercent
              settlementDay
              settlementTransferType
              contractStatus
              contractType
              bankAccount {
                id
                ownerId
                bankId
                name
                number
                bank {
                  name
                }
              }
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
