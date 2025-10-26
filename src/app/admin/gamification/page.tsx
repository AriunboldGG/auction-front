'use client';
import * as React from 'react';
import { useRef } from 'react';
import { ReloadOutlined } from '@ant-design/icons';
import { gql } from '@apollo/client';
import { t } from '@lingui/core/macro';
import { Button } from 'antd';

import GraphGrid, { GraphQuery } from '@/components/ag-grid/GraphGrid';
import PageHeader from '@/components/template/common/PageHeader';

import CreateGamificationDrawer from './CreateGamificationDrawer';

const generateGraphQuery: GraphQuery = (request, filter, sort, columns) => ({
  query: gql`
      query GetGamifications ($first: Int, $offset: Int, $filter: GamificationFilter) {
          gamifications (first: $first, offset: $offset, filter: $filter) {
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
    sort,
  },
  fetchPolicy: 'network-only',
});

export default function GamificationList() {
  const gridRef = useRef<GraphGrid>(null);
  return (
    <>
      <PageHeader
        title={t`Gamification`}
        rightSection={
          <div className="flex flex-row gap-2">
            <CreateButton />
            <Button onClick={() => gridRef.current?.api.refreshServerSide({ purge: true })} icon={<ReloadOutlined />} />
          </div>
        }
      />
      <GraphGrid
        ref={gridRef}
        graphQuery={generateGraphQuery}
        parseResponse={(d) => ({ rows: d.data.gamifications.nodes, total: d.data.gamifications.totalCount })}
        columnDefs={[
          {
            field: 'id',
            type: 'id',
            checkboxSelection: true,
            width: 120,
            cellRendererParams: {
              gid: true,
              link: ({ id }: { id: string }) => `/backoffice/gamification/${id}/edit`,
            },
            sort: 'desc',
          },
          { field: 'name', headerName: t`Name`, editable: true },
          // { field: 'participatingCount', headerName: t`Participants`, type: 'number', filter: false },
          { field: 'active', headerName: t`Status`, type: 'boolean', filter: false },
          { field: 'startsAt', headerName: t`Starts date`, type: 'date', filter: false },
          { field: 'expiresAt', headerName: t`Expires date`, type: 'date', filter: false },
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

// function DeleteBtn(params: ICellRendererParams) {
//   const [destroy, { loading }] = useGamificationUpdateMutation();
//   return (
//     <Button
//       onClick={() =>
//         destroy({ variables: { input: { id: params.data.id } } }).then(() => params.api.refreshServerSide({ purge: true }))
//       }
//       size="small"
//       type="primary"
//       icon={<DeleteOutlined />}
//       danger
//       loading={loading}
//     />
//   );
// }

function CreateButton() {
  const [open, setOpen] = React.useState(false);
  return (
    <>
      <Button type="primary" onClick={() => setOpen(true)}>
        {t`Create new ${t`gamification`}`}
      </Button>
      {open && <CreateGamificationDrawer onClose={() => setOpen(false)} />}
    </>
  );
}
