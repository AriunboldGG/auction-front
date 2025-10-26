'use client';

import React from 'react';
import { gql } from '@apollo/client';
import { t } from '@lingui/core/macro';

import GraphGrid, { GraphQuery } from '@/components/ag-grid/GraphGrid';
import PageHeader from '@/components/template/common/PageHeader';
import { UserContext } from '@/utils/providers';

export default function CreditScoreProducts() {
  const { regionId } = React.useContext(UserContext);
  // @ts-ignore
  const getCurrencyType = () => {
    // @ts-ignore
    if (regionId === 'Z2lkOi8vc3RvcmUtcGF5L1JlZ2lvbi8x') {
      return 'money';
    } else {
      return 'idr';
    }
  };
  return (
    <>
      <PageHeader title={t`Credit score products`} />
      <GraphGrid
        graphQuery={generateGraphQuery}
        parseResponse={(d) => ({ rows: d.data?.creditScoreProducts?.nodes, total: d.data?.creditScoreProducts.totalCount })}
        columnDefs={[
          {
            headerName: 'No',
            valueGetter: 'node.rowIndex + 1',
            width: 50,
            suppressMenu: true,
            filter: false,
          },
          {
            field: 'id',
            type: 'id',
            sortable: false,
            filter: false,
            pinned: 'right',
          },
          {
            field: 'name',
            headerName: t`Name`,
            width: 150,
            type: 'text',
            filter: false,
            cellStyle: {
              fontSize: '16px',
            },
          },
          {
            field: 'productCurrency',
            headerName: t`Currency`,
            type: 'text',
            width: 100,
            filter: false,
            // cellStyle: {textAlign: 'center', color: 'black', fontWeight: 'bold'},
          },
          {
            field: 'level',
            headerName: t`Level`,
            width: 90,
            type: 'text',
            filter: false,
            cellStyle: {
              textAlign: 'left',
              color: 'black',
              fontWeight: 'bold',
              fontSize: '18px',
              borderRadius: '16px',
            },
          },
          {
            field: 'maxLimit',
            headerName: t`Credit max limit`,
            type: ['number', getCurrencyType()],
            filter: false,
            cellStyle: {
              textAlign: 'center',
              // backgroundColor: 'orange',
              color: 'black',
              fontWeight: 'bold',
              fontSize: '15px',
            },
          },
          {
            field: 'scoreMax',
            headerName: t`Score max`,
            type: 'number',
            filter: false,
          },
          {
            field: 'scoreMin',
            headerName: t`Score min`,
            type: 'number',
            filter: false,
          },
          {
            field: 'productMaxLimit',
            headerName: t`Product max limit`,
            type: ['number', getCurrencyType()],
            filter: false,
          },
          {
            field: 'productMinLimit',
            headerName: t`Product min limit`,
            type: ['number', getCurrencyType()],
            filter: false,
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

const generateGraphQuery: GraphQuery = (request, filter, sort, columns) => ({
  query: gql`
    query GetCreditScoreProducts ($first: Int, $offset: Int) {
        creditScoreProducts (first: $first, offset: $offset) {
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
    // filter: filter,
    sort,
  },
  fetchPolicy: 'network-only',
});
