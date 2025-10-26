'use client';

import React, { useState } from 'react';
import { IoSettingsOutline } from 'react-icons/io5';
import { RxCross2 } from 'react-icons/rx';
import { gql } from '@apollo/client';
import { t } from '@lingui/core/macro';
import { Button, Dropdown, message, Popconfirm } from 'antd';

import { RenderAudienceAsTag, RenderGuideCategoryAsTag } from '@/app/[locale]/backoffice/guide/enum_helper';
import GraphGrid, { GraphQuery } from '@/components/ag-grid/GraphGrid';
import Link from '@/components/link';
import { useRouter } from '@/components/navigation';
import PageHeader from '@/components/template/common/PageHeader';
import { Guide, GuideAudienceKind, GuideCategory } from '@/gql/graphql';
import { useDestroyGuideMutation } from '@/gql/mutation/guide/guideDestroy.generated';
import { formatGidToInt } from '@/utils/helper';

export default function Guides() {
  const gridRef = React.useRef<GraphGrid>(null);
  const [destroy] = useDestroyGuideMutation();
  const [totalRowCount, setTotalRowCount] = useState<number>(1);
  const router = useRouter();

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const parseResponse = (d: any) => {
    const rows = d.data?.guides?.nodes;
    const total = d.data?.guides.totalCount;
    setTotalRowCount(total);
    return { rows, total };
  };

  const renderPinnedColumn = ({ data }: { data: Guide }) => {
    try {
      return (
        <div className="flex flex-row items-center gap-2">
          <Dropdown
            menu={{
              items: [
                {
                  label: (
                    <Popconfirm
                      title={t`Are you sure to delete?`}
                      description={t`After deleting, the data cannot be recovered`}
                      onConfirm={() => {
                        destroy({ variables: { id: data.id } }).then(() => {
                          message.success(t`Guide deleted`);
                          gridRef.current?.api?.refreshServerSide({ purge: true });
                        });
                      }}
                      onCancel={() => false}
                      okText={t`Yes`}
                      cancelText={t`No`}
                    >
                      <span className="text-danger">{t`Delete`}</span>
                    </Popconfirm>
                  ),
                  icon: <RxCross2 className="text-danger" size={14} />,
                  key: 2,
                },
              ],
            }}
            trigger={['click']}
          >
            <Button type="text">
              <IoSettingsOutline color="blue" size={16} />
            </Button>
          </Dropdown>

          <Link className="text-primary" href={`/backoffice/guide/edit/${data.id}`}>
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
      <PageHeader
        title={t`Guides`}
        rightSection={
          <div className="flex flex-row gap-2">
            <Button onClick={() => router.push('/backoffice/guide/create')} type="primary">
              {t`Add guide`}
            </Button>
          </div>
        }
      />
      <GraphGrid
        ref={gridRef}
        graphQuery={generateGraphQuery}
        parseResponse={parseResponse}
        components={[RenderAudienceAsTag, RenderGuideCategoryAsTag, renderPinnedColumn]}
        columnDefs={[
          {
            field: 'id',
            headerName: t`ID`,
            type: 'id',
            cellRenderer: renderPinnedColumn,
          },
          {
            field: 'title',
            headerName: t`Title`,
            flex: 1,
            type: 'text',
          },
          {
            field: 'category',
            headerName: t`Category`,
            flex: 1,
            cellRenderer: RenderGuideCategoryAsTag,
            filter: 'agSetColumnFilter',
            filterParams: {
              newRowsAction: 'keep',
              values: Object.keys(GuideCategory).map((key) => key.toLocaleLowerCase()),
            },
          },
          {
            field: 'audienceKind',
            headerName: t`Audience`,
            flex: 1,
            cellRenderer: RenderAudienceAsTag,
            filter: 'agSetColumnFilter',
            filterParams: {
              newRowsAction: 'keep',
              values: Object.keys(GuideAudienceKind).map((key) => key.toLocaleLowerCase()),
            },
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
      />
    </>
  );
}

const generateGraphQuery: GraphQuery = (request, filter, sort, columns) => ({
  query: gql`
    query GetGuides ($first: Int, $offset: Int, $filter: GuideFilter, $sort: SortFilter) {
      guides (first: $first, offset: $offset, filter: $filter, sort: $sort) {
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
