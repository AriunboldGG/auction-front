'use client';

import React, { useRef, useState } from 'react';
import { FaRotate } from 'react-icons/fa6';
import { ICellRendererParams } from '@ag-grid-community/core';
import { gql } from '@apollo/client';
import { t } from '@lingui/core/macro';
import { Button, message, Popconfirm } from 'antd';

import ArticleCategoryForm from '@/app/[locale]/backoffice/article/category/form';
import GraphGrid, { GraphQuery } from '@/components/ag-grid/GraphGrid';
import PageHeader from '@/components/template/common/PageHeader';
import { useArticleCategoryDestroyMutation } from '@/gql/mutation/article/category/destroy.generated';
import { formatGidToInt } from '@/utils/helper';

export default function ArticleCategoriesClient() {
  // eslint-disable-next-line  @typescript-eslint/no-explicit-any
  const [category, setCategory] = useState<any>(null);
  const gridRef = useRef<GraphGrid>(null);
  const [destroy] = useArticleCategoryDestroyMutation();

  const renderId = ({ data }: ICellRendererParams) => (
    <div className="flex flex-row gap-3">
      <Button size="small" onClick={() => setCategory(data)} className="ml-3">
        {t`Detail`}
      </Button>
      <Popconfirm
        title={t`Are you sure to delete this line?`}
        onConfirm={() =>
          destroy({ variables: { id: data.id } }).then(() => {
            message.success(`Successfully deleted"!`);
            gridRef.current?.api.refreshServerSide({ purge: true });
          })
        }
        okType="danger"
        okText={t`Remove`}
      >
        <Button size="small" danger className="ml-3">
          {t`Delete`}
        </Button>
      </Popconfirm>
    </div>
  );

  const renderGlobalId = (value: string) => {
    if (!value) return <></>;
    else return <span>{formatGidToInt(value)}</span>;
  };

  return (
    <>
      <PageHeader
        title={t`Article categories`}
        rightSection={
          <div className="flex flex-row gap-2">
            <Button type="primary" onClick={() => setCategory({})}>
              {t({
                message: 'Add category',
              })}
            </Button>
            <Button icon={<FaRotate />} onClick={() => gridRef.current?.api.refreshServerSide({ purge: true })} />
          </div>
        }
      />
      <GraphGrid
        ref={gridRef}
        graphQuery={generateGraphQuery}
        autoSizeStrategy={{ type: 'fitCellContents' }}
        parseResponse={(d) => ({ rows: d.data?.articleCategories?.nodes, total: d.data?.articleCategories.totalCount })}
        columnDefs={[
          {
            field: 'id',
            type: 'id',
            sortable: false,
            filter: false,
            headerName: '',
            cellRenderer: (params) => renderId(params),
            pinned: 'left',
          },
          {
            field: 'name',
            headerName: t`Name`,
          },
          {
            field: 'isGlobal',
            type: 'boolean',
          },
          {
            field: 'isActive',
            type: 'boolean',
          },
          {
            field: 'region.name',
            graph: 'region {name}',
          },
          {
            field: 'regionId',
            cellRenderer: ({ value }) => renderGlobalId(value),
          },
          {
            field: 'position',
            type: 'number',
          },
        ]}
        getRowId={(row) => row.data.id}
        cellSelection
        serverSideInitialRowCount={1}
        blockLoadDebounceMillis={50}
      />
      {!!category && (
        <ArticleCategoryForm
          category={category}
          close={() => {
            gridRef?.current?.api.refreshServerSide({ purge: true });
            setCategory(null);
          }}
        />
      )}
    </>
  );
}

const generateGraphQuery: GraphQuery = (request, filter, sort, columns) => ({
  query: gql`
    query GetArticleCategories ($first: Int, $offset: Int, $filter: ArticleCategoryFilter, $sort: SortFilter) {
      articleCategories (first: $first, offset: $offset, filter: $filter, sort: $sort) {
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
