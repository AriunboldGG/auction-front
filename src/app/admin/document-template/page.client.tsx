'use client';

import React from 'react';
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
    query GetDocumentTemplates($first: Int, $offset: Int, $filter: DocumentTemplateFilter) {
      documentTemplates(first: $first, offset: $offset, filter: $filter) {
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

export default function DocumentTemplates() {
  const router = useRouter();

  const renderId = (params: ICellRendererParams) => (
    <Link className="flex items-center text-primary" href={`/backoffice/document-template/detail/${params.data.id}`}>
      {formatGidToInt(params.data.id)}
      <InfoCircleOutlined className="ml-2" />
    </Link>
  );

  const renderTemplateUrl = (params: ICellRendererParams) => (
    <Link target="_blank" className="text-primary" href={params.data.template.url}>
      {params.data.template.url}
    </Link>
  );
  const renderStatus = ({ value }: ICellRendererParams) => (
    <Tag color={value === 0 ? 'red' : 'green'}>{value === 0 ? 'Inactive' : 'Active'}</Tag>
  );

  return (
    <>
      <PageHeader
        title={t`Document Templates`}
        rightSection={
          <div className="flex flex-row gap-2">
            <Button onClick={() => router.push('/backoffice/document-template/create')} type="primary">
              {t`Create document template`}
            </Button>
          </div>
        }
      />
      <GraphGrid
        graphQuery={generateGraphQuery}
        parseResponse={(d) => ({ rows: d.data?.documentTemplates?.nodes, total: d.data?.documentTemplates.totalCount })}
        components={[renderStatus, renderId, renderTemplateUrl]}
        overlayNoRowsTemplate={t`No data`}
        columnDefs={[
          {
            field: 'id',
            headerName: t`ID`,
            width: 80,
            cellRenderer: renderId,
          },
          {
            field: 'name',
            headerName: t`Name`,
            flex: 1,
          },
          {
            field: 'description',
            headerName: t`Description`,
            flex: 1,
          },
          {
            field: 'status',
            headerName: t`Status`,
            cellRenderer: renderStatus,
            flex: 1,
          },
          {
            field: 'classification',
            headerName: t`Classification`,
            flex: 1,
          },
          {
            field: 'template { url }',
            headerName: t`Template`,
            valueGetter: (params) => params.data.template.url,
            cellRenderer: renderTemplateUrl,
            flex: 1,
          },
          {
            field: 'updatedAt',
            headerName: t`Updated date`,
            type: 'date',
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
        blockLoadDebounceMillis={50}
      />
    </>
  );
}
