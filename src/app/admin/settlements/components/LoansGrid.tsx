import React, { useState } from 'react';
import { gql } from '@apollo/client';
import { t } from '@lingui/core/macro';

import { RenderStatusAsTagForGrid } from '@/app/[locale]/merchant-web/sales/components/enum_helper';
import GraphGrid, { GraphQuery } from '@/components/ag-grid/GraphGrid';
import Link from '@/components/link';
import { LoanRegular, LoanStatus, SortDirection } from '@/gql/graphql';
import { formatGidToInt } from '@/utils/helper';
import { formatNumberWithSeparator } from '@/utils/helper/formatNumber';

function generateGraphQuery(settlementId: number): GraphQuery {
  return (request, filter, sort, columns) => {
    if (!sort || Object.keys(sort).length === 0) {
      sort = { field: 'createdAt', direction: SortDirection.Desc };
    }

    filter = {
      ...filter,
      settlementId: { eq: settlementId },
    };

    return {
      query: gql`
        query GetLoansOfSettlement ($first: Int, $offset: Int, $filter: LoanFilter, $sort: SortFilter) {
          loans (first: $first, offset: $offset, filter: $filter, sort: $sort) {
            totalCount ${request.startRow! > 0 ? '@include(if: false)' : ''}
            nodes {
              id
              ${columns.join()}
              store {
                id
              }
            }
          }
        }
      `,
      variables: {
        offset: request.startRow,
        first: request.endRow! - request.startRow!,
        filter,
        sort,
      },
      fetchPolicy: 'network-only',
      skip: !settlementId,
    };
  };
}

const renderPinnedColumn = ({ data: loan }: { data: LoanRegular }) => (
  <Link
    className="text-primary"
    href={{
      pathname: `/backoffice/loans`,
      query: { fm: JSON.stringify({ id: { filterType: 'number', type: 'equals', filter: formatGidToInt(loan.id) } }) },
    }}
  >
    {loan.number}
  </Link>
);

export function LoansGrid({ settlementId }: { settlementId: string }) {
  const gridRef = React.useRef<GraphGrid>(null);
  const [totalRowCount, setTotalRowCount] = useState<number>(1);

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const parseResponse = (d: any) => {
    const rows = d.data?.loans?.nodes;
    const total = d.data?.loans?.totalCount;
    setTotalRowCount(total);
    return { rows, total };
  };

  return (
    <>
      <GraphGrid
        className="w-full rounded-lg bg-white text-sm shadow"
        ref={gridRef}
        graphQuery={generateGraphQuery(formatGidToInt(settlementId))}
        parseResponse={parseResponse}
        components={[RenderStatusAsTagForGrid, renderPinnedColumn]}
        paginationPageSize={20}
        columnDefs={[
          {
            field: 'id',
            type: 'number',
            headerName: t`Loan ID`,
            valueGetter: ({ data }) => formatGidToInt(data.id),
            flex: 1,
            minWidth: 150,
            maxWidth: 300,
            headerClass: 'text-center text-black-2 font-bold',
          },
          {
            field: 'number',
            headerName: t`Number`,
            type: 'text',
            cellRenderer: renderPinnedColumn,
            pinned: 'left',
            flex: 1,
            minWidth: 150,
            maxWidth: 300,
            headerClass: 'text-center text-black-2 font-bold',
            cellClass: 'justify-center',
          },
          {
            field: 'status',
            headerName: t`Status`,
            type: 'text',
            cellRenderer: (p) => RenderStatusAsTagForGrid(p.value),
            filter: 'agSetColumnFilter',
            filterParams: {
              newRowsAction: 'keep',
              values: Object.keys(LoanStatus).map((key) => key.toLocaleLowerCase()),
            },
            flex: 1,
            minWidth: 150,
            maxWidth: 300,
            headerClass: 'text-center text-black-2 font-bold',
          },
          {
            field: 'amount',
            type: ['number', 'money'],
            headerName: t`Total amount`,
            flex: 1,
            minWidth: 150,
            maxWidth: 300,
            headerClass: 'text-center text-black-2 font-bold',
            cellClass: 'justify-start',
          },
          {
            field: 'user.phone',
            graph: 'user {phone}',
            type: 'text',
            headerName: t`User phone`,
            valueFormatter: (field) => (field.value ? `+${formatNumberWithSeparator(field.value, 4, ' ')}` : ''),
            flex: 1,
            minWidth: 150,
            maxWidth: 300,
            headerClass: 'text-center text-black-2 font-bold',
          },
          {
            field: 'store.name',
            type: 'text',
            graph: 'store {name}',
            headerName: t`Store name`,
            flex: 1,
            minWidth: 150,
            maxWidth: 300,
            headerClass: 'text-center text-black-2 font-bold',
          },
          {
            field: 'store.id',
            type: 'text',
            graph: 'store {id name}',
            headerName: t`Store ID`,
            valueGetter: ({ data }) => formatGidToInt(data.store?.id),
            flex: 1,
            minWidth: 150,
            maxWidth: 300,
            headerClass: 'text-center text-black-2 font-bold',
          },
          {
            field: 'merchant.name',
            type: 'text',
            graph: 'merchant {name}',
            headerName: t`Merchant`,
            flex: 1,
            minWidth: 150,
            maxWidth: 300,
            headerClass: 'text-center text-black-2 font-bold',
          },
          {
            field: 'createdAt',
            headerName: t`Created at`,
            type: 'date',
            filter: 'agDateColumnFilter',
            filterParams: {
              maxNumConditions: 1,
            },
            flex: 1,
            minWidth: 150,
            maxWidth: 300,
            headerClass: 'text-center text-black-2 font-bold',
          },
          {
            field: 'description',
            headerName: t`Description`,
            type: 'text',
            flex: 1,
            minWidth: 150,
            maxWidth: 300,
            headerClass: 'text-center text-black-2 font-bold',
          },
          {
            field: 'settlementId',
            headerName: t`Settlement id`,
            type: 'number',
            valueGetter: ({ data }) => formatGidToInt(data.settlementId),
            flex: 1,
            minWidth: 150,
            maxWidth: 300,
            headerClass: 'text-center text-black-2 font-bold',
          },
        ]}
        getRowId={(row) => row.data.id}
        pagination={true}
        serverSideInitialRowCount={totalRowCount}
        blockLoadDebounceMillis={50}
        style={{}}
        domLayout="autoHeight"
      />
    </>
  );
}
