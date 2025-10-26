'use client';

import React, { useRef } from 'react';
import { FaArrowsRotate } from 'react-icons/fa6';
import { ICellRendererParams } from '@ag-grid-community/core';
import { gql } from '@apollo/client';
import { t } from '@lingui/core/macro';
import { Button, Tooltip } from 'antd';
import dayjs from 'dayjs';

import GraphGrid, { GraphQuery } from '@/components/ag-grid/GraphGrid';
import { formatGidToInt } from '@/utils/helper';
import { truncateString } from '@/utils/helpers';

type Props = {
  targetId?: number;
  targetType?: string;
};

export default function ApiLogList({ targetId, targetType }: Props) {
  const gridRef = useRef<GraphGrid>(null);

  const renderId = ({ data }: ICellRendererParams) => <Button type="link">{formatGidToInt(data.id)}</Button>;

  const renderToolTip = (val: string, num: number) => {
    if (!val) {
      return <></>;
    } else {
      return (
        <Tooltip title={val}>
          <span>{truncateString(val, num)}</span>
        </Tooltip>
      );
    }
  };

  return (
    <>
      <div className="text-right">
        <Button icon={<FaArrowsRotate />} onClick={() => gridRef.current?.api.refreshServerSide({ purge: true })}></Button>
      </div>
      <GraphGrid
        ref={gridRef}
        graphQuery={generateGraphQuery({ targetId, targetType })}
        parseResponse={(d) => ({ rows: d.data?.apiLogs?.nodes, total: d.data?.apiLogs.totalCount })}
        columnDefs={[
          {
            field: 'id',
            headerName: t`ID`,
            type: 'id',
            filter: false,
            cellRenderer: renderId,
          },
          {
            field: 'targetId',
            headerName: t`Target ID`,
            type: 'id',
          },
          {
            field: 'targetType',
            headerName: t`Target type`,
            type: 'text',
            width: 100,
          },
          {
            field: 'url',
            headerName: t`URL`,
            type: 'text',
            width: 200,
            cellRenderer: ({ data }) => renderToolTip(data.url, 50),
          },
          {
            field: 'request',
            headerName: t`Request`,
            filter: false,
            cellRenderer: ({ data }) => renderToolTip(data.request, 50),
          },
          {
            field: 'response',
            headerName: t`Response`,
            type: 'text',
            filter: false,
            cellRenderer: ({ value }) => renderToolTip(value, 50),
          },
          {
            field: 'requestMethod',
            headerName: t`Method`,
            filter: false,
            sortable: false,
          },
          {
            field: 'requestAt',
            headerName: t`Request date`,
            sortingOrder: ['desc', null],
            sortable: true,
            sort: 'desc',
            type: 'date',
            valueFormatter: ({ value }) => (value ? dayjs(value).format('YYYY-MM-DD HH:mm:ss') : ''),
          },
          {
            field: 'responseAt',
            headerName: t`Request date`,
            type: 'date',
          },
          // {
          //   field: 'headers',
          //   filter: false,
          //   cellRenderer: ({ data }) => renderToolTip(data.headers, 50),
          // },
          {
            field: 'preferences',
            filter: false,
          },
        ]}
        getRowId={(row) => row.data.id}
        cellSelection
        serverSideInitialRowCount={1}
        blockLoadDebounceMillis={50}
        className="w-full"
      />
    </>
  );
}

function generateGraphQuery({ targetId, targetType }: Props): GraphQuery {
  return (request, filter, sort, columns) => {
    let modifiedFilter = filter;
    if (targetId && targetType) {
      modifiedFilter = { ...filter, targetId: { eq: targetId }, targetType: { eq: targetType } };
    }
    return {
      query: gql`
        query GetApiLogs ($first: Int, $offset: Int, $filter: ApiLogFilter, $sort: SortFilter) {
          apiLogs (first: $first, offset: $offset, filter: $filter, sort: $sort) {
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
        filter: modifiedFilter,
        sort,
      },
      fetchPolicy: 'network-only',
    };
  };
}
