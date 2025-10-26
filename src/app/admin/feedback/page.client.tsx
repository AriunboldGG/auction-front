'use client';

import React, { useState } from 'react';
import { gql } from '@apollo/client';
import { t } from '@lingui/core/macro';

import { RenderFeedbackCategoryAsTag, RenderStatusAsTag } from '@/app/[locale]/backoffice/feedback/enum_helper';
import GraphGrid, { GraphQuery } from '@/components/ag-grid/GraphGrid';
import Link from '@/components/link';
import PageHeader from '@/components/template/common/PageHeader';
import { Feedback, FeedbackCategory, FeedbackStatus, FeedbackSystem } from '@/gql/graphql';
import { formatGidToInt } from '@/utils/helper';

export default function FeedbackPage() {
  const gridRef = React.useRef<GraphGrid>(null);
  const [totalRowCount, setTotalRowCount] = useState<number>(1);

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const parseResponse = (d: any) => {
    const rows = d.data?.feedbacks?.nodes;
    const total = d.data?.feedbacks?.totalCount;
    setTotalRowCount(total);
    return { rows, total };
  };

  const renderPinnedColumn = ({ data }: { data: Feedback }) => {
    try {
      return (
        <div className="flex flex-row items-center gap-2">
          <Link className="text-primary" href={`/backoffice/feedback/respond/${data.id}`}>
            {formatGidToInt(data.id)}
          </Link>
        </div>
      );
    } catch (error) {
      console.error('Error in renderPinnedColumn', error);
      return 'Error';
    }
  };

  return (
    <>
      <PageHeader title={t`Feedbacks`} />
      <GraphGrid
        ref={gridRef}
        graphQuery={generateGraphQuery}
        parseResponse={parseResponse}
        components={[RenderFeedbackCategoryAsTag, RenderStatusAsTag, renderPinnedColumn]}
        columnDefs={[
          {
            field: 'number',
            headerName: t`Number`,
            flex: 1,
            type: 'text',
            cellRenderer: renderPinnedColumn,
          },
          {
            field: 'category',
            headerName: t`Category`,
            flex: 1,
            cellRenderer: RenderFeedbackCategoryAsTag,
            filter: 'agSetColumnFilter',
            filterParams: {
              newRowsAction: 'keep',
              values: Object.keys(FeedbackCategory).map((key) => key.toLocaleLowerCase()),
            },
          },
          {
            field: 'status',
            headerName: t`Status`,
            flex: 1,
            cellRenderer: RenderStatusAsTag,
            filter: 'agSetColumnFilter',
            filterParams: {
              newRowsAction: 'keep',
              values: Object.keys(FeedbackStatus).map((key) => key.toLocaleLowerCase()),
            },
          },
          {
            field: 'systemType',
            headerName: t`System`,
            flex: 1,
            filter: 'agSetColumnFilter',
            filterParams: {
              newRowsAction: 'keep',
              values: Object.keys(FeedbackSystem).map((key) => key.toLocaleLowerCase()),
            },
          },
          {
            field: 'followUpConsent',
            headerName: t`Follow up?`,
            flex: 1,
            type: 'boolean',
          },
          {
            field: 'merchant.name',
            headerName: t`Merchant`,
            graph: 'merchant {name}',
            type: 'text',
            flex: 1,
          },
          {
            field: 'sender.email',
            graph: 'sender {email}',
            type: 'text',
            headerName: t`Sender email`,
            flex: 1,
          },
          {
            field: 'responder.email',
            graph: 'responder {email}',
            type: 'text',
            headerName: t`Responder email`,
            flex: 1,
          },
          {
            field: 'respondAt',
            type: 'date',
            filter: 'agDateColumnFilter',
            filterParams: {
              maxNumConditions: 1,
            },
            flex: 1,
          },
          {
            field: 'createdAt',
            type: 'date',
            filter: 'agDateColumnFilter',
            filterParams: {
              maxNumConditions: 1,
            },
            flex: 1,
          },
        ]}
        getRowId={(row) => row.data.id}
        cellSelection
        serverSideInitialRowCount={totalRowCount}
        overlayNoRowsTemplate={t`No data`}
        blockLoadDebounceMillis={50}
        className="w-full"
        style={{}}
        domLayout="autoHeight"
        paginationPageSize={20}
        pagination={true}
      />
    </>
  );
}

const generateGraphQuery: GraphQuery = (request, filter, sort, columns) => ({
  query: gql`
    query GetFeedbacks ($first: Int, $offset: Int, $filter: FeedbackFilter, $sort: SortFilter) {
      feedbacks (first: $first, offset: $offset, filter: $filter, sort: $sort) {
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
