'use client';

import React, { useRef, useState } from 'react';
import { FaRotate } from 'react-icons/fa6';
import { ICellRendererParams } from '@ag-grid-community/core';
import { gql } from '@apollo/client';
import { t } from '@lingui/core/macro';
import { Button, message, Popconfirm } from 'antd';

import ArticleForm from '@/app/[locale]/backoffice/article/article/form';
import { ImagePreviewCell } from '@/components/ag-grid/cell';
import GraphGrid, { GraphQuery } from '@/components/ag-grid/GraphGrid';
import PageHeader from '@/components/template/common/PageHeader';
import { useArticleCategoryDestroyMutation } from '@/gql/mutation/article/category/destroy.generated';

export default function ArticlesClient() {
  // eslint-disable-next-line  @typescript-eslint/no-explicit-any
  const [article, setArticle] = useState<any>(null);
  const gridRef = useRef<GraphGrid>(null);
  const [destroy] = useArticleCategoryDestroyMutation();

  const renderId = ({ data }: ICellRendererParams) => (
    <div className="flex flex-row gap-3">
      <Button
        size="small"
        onClick={() => {
          setArticle(data);
        }}
        className="ml-3"
      >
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

  return (
    <>
      <PageHeader
        title={t`Articles`}
        rightSection={
          <div className="flex flex-row gap-2">
            <Button type="primary" onClick={() => setArticle({})}>
              {t({
                message: 'Add article',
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
        parseResponse={(d) => ({ rows: d.data?.articleArticles?.nodes, total: d.data?.articleArticles.totalCount })}
        columnDefs={[
          {
            field: 'id',
            type: 'id',
            sortable: false,
            filter: false,
            headerName: '',
            cellRenderer: renderId,
            pinned: 'left',
          },
          {
            field: 'title',
            headerName: t`Title`,
          },
          {
            field: 'isExternal',
            type: 'boolean',
          },
          {
            field: 'link',
            type: 'text',
          },
          {
            field: 'source',
            type: 'text',
          },
          {
            field: 'thumbnail',
            headerName: t`Thumbnail`,
            graph: 'thumbnail {url}',
            cellRenderer: (value) => ImagePreviewCell(value, 100, 50),
            filter: false,
            sortable: false,
          },
          {
            field: 'category.name',
            graph: 'category {name}',
          },
          {
            field: 'categoryId',
            type: 'id',
          },
          {
            field: 'status',
          },
          {
            field: 'publishedAt',
            type: 'date',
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
      {!!article && (
        <ArticleForm
          article={article}
          close={() => {
            gridRef?.current?.api.refreshServerSide({ purge: true });
            setArticle(null);
          }}
        />
      )}
    </>
  );
}

const generateGraphQuery: GraphQuery = (request, filter, sort, columns) => ({
  query: gql`
    query GetArticles ($first: Int, $offset: Int, $filter: ArticleArticleFilter, $sort: SortFilter) {
      articleArticles (first: $first, offset: $offset, filter: $filter, sort: $sort) {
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
