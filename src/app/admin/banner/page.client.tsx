'use client';

import React, { useState } from 'react';
import { ICellRendererParams } from '@ag-grid-community/core';
import { gql } from '@apollo/client';
import { t } from '@lingui/core/macro';
import { Button, notification, Popconfirm } from 'antd';

import CreateBannerDrawer from '@/app/[locale]/backoffice/banner/form';
import GraphGrid, { GraphQuery } from '@/components/ag-grid/GraphGrid';
import Link from '@/components/link';
import PageHeader from '@/components/template/common/PageHeader';
import { useBannerDestroyMutation } from '@/gql/mutation/banner/bannerDestroy.generated';

export default function LoanProducts() {
  // eslint-disable-next-line  @typescript-eslint/no-explicit-any
  const [open, setOpen] = useState<boolean>(false);
  const [destroy] = useBannerDestroyMutation();
  const renderActionCell = ({ data }: ICellRendererParams) => (
    <div className="flex flex-row gap-2 px-4">
      <Link href={`/backoffice/banner/edit/${data.id}`} className="text-primary">
        {t`Edit`}
      </Link>
      <Popconfirm
        title={t`Are you sure to delete?`}
        description={t`After deleting, the data cannot be recovered`}
        onConfirm={() => {
          destroy({ variables: { id: data.id } }).then(() => {
            notification.open({ message: t`Banner deleted`, type: 'success' });
          });
        }}
        onCancel={() => false}
        okText={t`Yes`}
        cancelText={t`No`}
      >
        <span className="text-danger">{t`Delete`}</span>
      </Popconfirm>
    </div>
  );
  return (
    <>
      <PageHeader
        title={t`Banners`}
        rightSection={
          <div className="flex flex-row gap-2">
            <Button type="primary" onClick={() => setOpen(true)}>
              {t`Add banner`}
            </Button>
          </div>
        }
      />
      <GraphGrid
        graphQuery={generateGraphQuery}
        parseResponse={(d) => ({ rows: d.data?.banners?.nodes, total: d.data?.banners.totalCount })}
        columnDefs={[
          {
            field: 'id',
            headerName: t`ID`,
            type: 'id',
            hide: true,
          },
          {
            pinned: 'left',
            sortable: false,
            filter: false,
            cellRenderer: renderActionCell,
          },
          {
            field: 'name',
            headerName: t`Name`,
            flex: 1,
            type: 'text',
          },
          {
            field: 'status',
            headerName: t`Status`,
            flex: 1,
            type: 'boolean',
          },
          {
            field: 'page',
            headerName: t`Page`,
            flex: 1,
          },
        ]}
        getRowId={(row) => row.data.id}
        cellSelection
        serverSideInitialRowCount={1}
        blockLoadDebounceMillis={50}
        className="w-full"
      />
      {open && <CreateBannerDrawer onClose={() => setOpen(false)} />}
    </>
  );
}

const generateGraphQuery: GraphQuery = (request, filter, sort, columns) => ({
  query: gql`
    query GetBanners ($first: Int, $offset: Int, $filter: BannerFilter, $sort: SortFilter) {
      banners (first: $first, offset: $offset, filter: $filter, sort: $sort) {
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
