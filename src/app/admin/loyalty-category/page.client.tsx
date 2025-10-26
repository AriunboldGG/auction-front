'use client';

import React, { useRef, useState } from 'react';
import { ICellRendererParams } from '@ag-grid-community/core';
import { gql } from '@apollo/client';
import { t } from '@lingui/core/macro';
import { Button, Popconfirm } from 'antd';

import CategoryForm from '@/app/[locale]/backoffice/loyalty-category/form';
import { ImagePreviewCell } from '@/components/ag-grid/cell';
import GraphGrid, { GraphQuery } from '@/components/ag-grid/GraphGrid';
import PageHeader from '@/components/template/common/PageHeader';

export default function LoanProducts() {
  // eslint-disable-next-line  @typescript-eslint/no-explicit-any
  const [category, setCategory] = useState<any>(null);
  const gridRef = useRef<GraphGrid>(null);

  const renderPreferences = ({ data }: ICellRendererParams) => (
    <div>
      <div>
        {t`Active purchase limit`}: {data.preferences?.active_purchase_limit}
      </div>
      <div>
        {t`Credit score limit`}: {data.preferences?.credit_score_limit}
      </div>
    </div>
  );
  const renderActionCell = ({ data }: ICellRendererParams) => (
    <div className="flex flex-row gap-2 px-4">
      <span className="text-primary" onClick={() => setCategory(data)}>
        {t`Edit`}
      </span>
      <Popconfirm
        title={t`Are you sure to delete this category?`}
        description={t`After deleting, the data cannot be recovered`}
        onConfirm={() => false}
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
        title={t`Categories`}
        rightSection={
          <div className="flex flex-row gap-2">
            <Button type="primary" onClick={() => setCategory({})}>
              {t({
                message: 'Add category',
                context: 'system',
                comment: 'Category list цонхон дээр гарах add button text',
              })}
            </Button>
          </div>
        }
      />
      <GraphGrid
        ref={gridRef}
        graphQuery={generateGraphQuery}
        parseResponse={(d) => ({ rows: d.data?.loyaltyCategories?.nodes, total: d.data?.loyaltyCategories.totalCount })}
        columnDefs={[
          {
            field: 'id',
            headerName: t`ID`,
            type: 'id',
            filter: false,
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
            type: 'text',
            filter: false,
          },
          {
            field: 'image',
            headerName: t`Image`,
            graph: 'image {url}',
            flex: 1,
            cellRenderer: (value) => ImagePreviewCell(value, 60, 35),
            filter: false,
          },
          {
            field: 'description',
            headerName: t`Description`,
            type: 'text',
            filter: false,
          },
          {
            field: 'preferences',
            filter: false,
            cellRenderer: renderPreferences,
          },
          {
            field: 'active',
            headerName: t`Active`,
            flex: 1,
            type: 'boolean',
            filter: false,
          },
          {
            field: 'isB2b',
            headerName: t`Is B2B`,
            flex: 1,
            type: 'boolean',
            filter: false,
          },
        ]}
        getRowId={(row) => row.data.id}
        cellSelection
        serverSideInitialRowCount={1}
        blockLoadDebounceMillis={50}
        className="w-full"
      />
      {!!category && (
        <CategoryForm
          category={category}
          close={() => {
            setCategory(null);
            gridRef.current?.api.refreshServerSide({ purge: true });
          }}
        />
      )}
    </>
  );
}

const generateGraphQuery: GraphQuery = (request, filter, sort, columns) => ({
  query: gql`
    query GetUserLoyaltyCategories ($first: Int, $offset: Int) {
      loyaltyCategories (first: $first, offset: $offset) {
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
    sort,
  },
  fetchPolicy: 'network-only',
});
