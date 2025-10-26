'use client';
import React, { useRef } from 'react';
import { ICellRendererParams } from '@ag-grid-community/core';
import { InfoCircleOutlined } from '@ant-design/icons';
import { gql } from '@apollo/client';
import { t } from '@lingui/core/macro';
import { Button, Tag } from 'antd';

import GraphGrid, { GraphQuery } from '@/components/ag-grid/GraphGrid';
import Link from '@/components/link';
import { useRouter } from '@/components/navigation';
import PageHeader from '@/components/template/common/PageHeader';
import { formatGidToInt } from '@/utils/helper';

const generateGraphQuery: GraphQuery = (request, filter, sort, columns) => ({
  query: gql`
    query GetBankAccounts ($first: Int, $offset: Int, $filter: AccountFilter) {
      bankAccountsSearch (first: $first, offset: $offset, filter: $filter) {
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
    sort,
  },
  fetchPolicy: 'network-only',
});

export default function BankAccounts() {
  const gridRef = useRef<GraphGrid>(null);
  const router = useRouter();
  const renderDetailLink = (params: ICellRendererParams) => (
    <Link className="flex items-center text-primary" href={`/backoffice/bank/bank-accounts/detail/${params.data.id}`}>
      {formatGidToInt(params.data.id)}
      <InfoCircleOutlined className="ml-2" />
    </Link>
  );

  const renderOwnerDetailLink = (params: ICellRendererParams) => {
    let href: string;
    if (params.data.ownerType === 'Merchant::Merchant') {
      href = `/backoffice/merchants/detail/${params.data.ownerId}`;
    } else if (params.data.ownerType === 'Merchant::Store') {
      href = `/backoffice/stores/detail/${params.data.ownerId}`;
    } else {
      // (params.data.ownerType === 'User')
      href = `/backoffice/client/detail/${params.data.ownerId}`;
    }
    return (
      <Link className="flex items-center text-secondary" href={href}>
        {formatGidToInt(params.data.ownerId)}
        <InfoCircleOutlined className="ml-2" />
      </Link>
    );
  };

  const renderStatus = ({ value }: ICellRendererParams) => (
    <Tag color={value === 0 ? 'red' : 'green'}>{value === 0 ? 'Inactive' : 'Active'}</Tag>
  );
  return (
    <>
      <PageHeader
        title={t`Bank accounts`}
        rightSection={
          <div className="flex flex-row gap-2">
            <Button onClick={() => router.push(`/backoffice/bank/bank-accounts/create`)} type="primary">
              {t`Create bank account`}
            </Button>
          </div>
        }
      />

      <GraphGrid
        ref={gridRef}
        graphQuery={generateGraphQuery}
        parseResponse={(d) => ({
          rows: d.data?.bankAccountsSearch?.nodes,
          total: d.data?.bankAccountsSearch.totalCount,
        })}
        components={[renderStatus, renderDetailLink, renderOwnerDetailLink]}
        columnDefs={[
          {
            field: 'id',
            headerName: t`ID`,
            cellRenderer: renderDetailLink,
            width: 80,
          },
          {
            field: 'name',
            headerName: t`Name`,
            flex: 1,
          },
          {
            field: 'number',
            headerName: t`Number`,
            flex: 1,
          },
          {
            field: 'bank.name',
            headerName: t`bank name`,
            flex: 1,
            graph: 'bank {name}',
          },
          {
            field: 'currency',
            headerName: t`currency`,
            flex: 1,
          },
          {
            field: 'ownerId',
            headerName: t`ownerId`,
            flex: 1,
            cellRenderer: renderOwnerDetailLink,
          },
          {
            field: 'ownerType',
            headerName: t`ownerType`,
            flex: 1,
          },
          {
            field: 'isConfirm',
            headerName: t`isConfirm`,
            cellRenderer: renderStatus,
            flex: 1,
          },
          {
            field: 'isDefault',
            headerName: t`isDefault`,
            cellRenderer: renderStatus,
            flex: 1,
          },
          {
            field: 'isActive',
            headerName: t`isActive`,
            cellRenderer: renderStatus,
            flex: 1,
          },
          {
            field: 'updatedAt',
            headerName: t`Updated date`,
            type: 'date',
            flex: 1,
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
