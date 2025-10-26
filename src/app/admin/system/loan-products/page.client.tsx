'use client';

import React, { useRef, useState } from 'react';
import { ICellRendererParams } from '@ag-grid-community/core';
import { gql } from '@apollo/client';
import { t } from '@lingui/core/macro';
import { Button } from 'antd';

import LoanProductForm from '@/app/[locale]/backoffice/system/loan-products/form';
import { ImagePreviewCell } from '@/components/ag-grid/cell';
import GraphGrid, { GraphQuery } from '@/components/ag-grid/GraphGrid';
import PageHeader from '@/components/template/common/PageHeader';
import { formatMoney } from '@/utils/helper';

export default function LoanProducts() {
  // eslint-disable-next-line  @typescript-eslint/no-explicit-any
  const [product, setProduct] = useState<any>(null);
  const gridRef = useRef<GraphGrid>(null);

  const renderId = ({ data }: ICellRendererParams) => (
    <Button size="small" onClick={() => setProduct(data)} className="ml-3">
      {t`Detail`}
    </Button>
  );

  return (
    <>
      <PageHeader
        title={t`Loan products`}
        rightSection={
          <div className="flex flex-row gap-2">
            <Button type="primary" onClick={() => setProduct({})}>
              {t({
                message: 'Add product',
                context: 'system',
                comment: 'Мерчтант нэмэх цонхон дээр гарах text',
              })}
            </Button>
          </div>
        }
      />
      <GraphGrid
        ref={gridRef}
        graphQuery={generateGraphQuery}
        autoSizeStrategy={{ type: 'fitCellContents' }}
        parseResponse={(d) => ({ rows: d.data?.loanProducts?.nodes, total: d.data?.loanProducts.totalCount })}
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
            field: 'image',
            headerName: t`Image`,
            graph: 'image {url}',
            cellRenderer: (value) => ImagePreviewCell(value, 60, 35),
            filter: false,
          },
          {
            field: 'icon',
            headerName: t`Icon`,
            graph: 'icon {url}',
            cellRenderer: (value) => ImagePreviewCell(value, 36, 36),
            filter: false,
          },
          {
            field: 'status',
            headerName: t`Status`,
            type: 'text',
            cellRenderer: (params) => (params.value ? t`Active` : t`InActive`),
          },
          {
            field: 'duration',
            headerName: t`Duration`,
            type: 'number',
          },
          {
            field: 'durationUnit',
            headerName: t`Duration unit`,
            type: 'text',
          },
          {
            field: 'divisionPeriod',
            headerName: t`Division period`,
            type: 'number',
          },
          {
            field: 'maxLoanAmount',
            headerName: t`Max loan amount`,
            type: 'money',
            valueFormatter: (params) => formatMoney(params.value),
          },
          {
            field: 'minLoanAmount',
            headerName: t`Min loan amount`,
            type: 'money',
            valueFormatter: (params) => formatMoney(params.value),
          },
          {
            field: 'description',
            headerName: t`Description`,
            type: 'text',
          },
          {
            field: 'position',
            headerName: t`Position`,
            type: 'number',
            sortingOrder: ['asc', null],
            sortable: true,
            sort: 'asc',
          },
          {
            field: 'dedicatedClass',
            type: 'text',
          },
          {
            field: 'hasAdvance',
            type: 'boolean',
          },
          {
            field: 'advancePercent',
            type: 'number',
          },
          {
            field: 'advanceSpcPercent',
            type: 'number',
          },
          {
            field: 'isLockSpc',
            type: 'boolean',
          },
          {
            field: 'isAdvanceSpc',
            type: 'boolean',
          },
        ]}
        getRowId={(row) => row.data.id}
        cellSelection
        serverSideInitialRowCount={1}
        blockLoadDebounceMillis={50}
      />
      {!!product && (
        <LoanProductForm
          product={product}
          close={() => {
            gridRef?.current?.api.refreshServerSide({ purge: true });
            setProduct(null);
          }}
        />
      )}
    </>
  );
}

const generateGraphQuery: GraphQuery = (request, filter, sort, columns) => ({
  query: gql`
    query products ($first: Int, $offset: Int, $filter: ProductFilter, $sort: SortFilter) {
      loanProducts (first: $first, offset: $offset, filter: $filter, sort: $sort) {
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
