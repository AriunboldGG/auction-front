'use client';

import React, { useRef, useState } from 'react';
import { ICellRendererParams } from '@ag-grid-community/core';
import { gql } from '@apollo/client';
import { t } from '@lingui/core/macro';
import { Button, notification, Popconfirm } from 'antd';

import GraphGrid, { GraphQuery } from '@/components/ag-grid/GraphGrid';
import PageHeader from '@/components/template/common/PageHeader';
import { useTagDestroyMutation } from '@/gql/mutation/merchant/tag/tagDestroy.generated';

import TagForm from './form';

export default function MerchantTags() {
  // eslint-disable-next-line  @typescript-eslint/no-explicit-any
  const [tag, setTag] = useState<any>(null);
  const gridRef = useRef<GraphGrid>(null);
  const [destroy] = useTagDestroyMutation();
  const renderActionCell = ({ data }: ICellRendererParams) => (
    <div className="flex flex-row gap-2 px-4">
      <span className="text-primary" onClick={() => setTag(data)}>
        {t`Edit`}
      </span>
      <Popconfirm
        title={t`Are you sure to delete this tag?`}
        description={t`After deleting, the data cannot be recovered`}
        onConfirm={() => {
          destroy({
            variables: {
              id: data?.id as string,
            },
          }).then(() => {
            notification.open({ message: t`Tag deleted successfully`, type: 'success' });
            gridRef.current?.api.refreshServerSide({ purge: true });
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
        title={t`Merchant tags`}
        rightSection={
          <div className="flex flex-row gap-2">
            <Button type="primary" onClick={() => setTag({})}>
              {t({
                message: 'Add tag',
                context: 'system',
                comment: 'tag list цонхон дээр гарах add button text',
              })}
            </Button>
          </div>
        }
      />
      <GraphGrid
        ref={gridRef}
        graphQuery={generateGraphQuery}
        parseResponse={(d) => ({ rows: d.data?.tags?.nodes, total: d.data?.tags.totalCount })}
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
            field: 'position',
            headerName: t`Position`,
            flex: 1,
            type: 'number',
          },
          {
            field: 'preferences',
            hide: true,
          },
        ]}
        getRowId={(row) => row.data.id}
        cellSelection
        serverSideInitialRowCount={1}
        blockLoadDebounceMillis={50}
        className="w-full"
      />
      {!!tag && (
        <TagForm
          tag={tag}
          close={() => {
            setTag(null);
            gridRef.current!.api.refreshServerSide({ purge: true });
          }}
        />
      )}
    </>
  );
}

const generateGraphQuery: GraphQuery = (request, filter, sort, columns) => ({
  query: gql`
    query GetTags ($first: Int, $offset: Int, $filter: TagFilter, $sort: SortFilter) {
      tags (first: $first, offset: $offset, filter: $filter, sort: $sort) {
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
