import React from 'react';
import { ICellRendererParams } from '@ag-grid-community/core';

import AgGridSimple from '@/components/ag-grid/AgGridSimple';
import { GetUserQuery } from '@/gql/query/user/getUser.generated';
type UserStatProps = {
  data: Extract<GetUserQuery['user'], { __typename?: 'User' }> | null;
};

const renderAuditedChanges = ({ value }: ICellRendererParams) => {
  // Convert the auditedChanges object to a string
  const auditedChangesStr = JSON.stringify(value);
  return <pre>{auditedChangesStr}</pre>;
};
export default function UserAuditLogs({ data }: UserStatProps) {
  return (
    <div>
      <AgGridSimple
        columnDefs={[
          { headerName: 'ID', field: 'id', sortable: true, filter: true },
          { headerName: 'Audit type', field: 'auditableType', sortable: true, filter: true },
          { headerName: 'User type', field: 'userType', sortable: true, filter: true },
          { headerName: 'Action', field: 'action', sortable: true, filter: true },
          {
            headerName: 'Whats changed',
            field: 'auditedChanges',
            sortable: true,
            filter: true,
            cellRenderer: renderAuditedChanges,
          },
          { headerName: 'Comment', field: 'comment', sortable: true, filter: true },
          { headerName: 'Remote address', field: 'remoteAddress', sortable: true, filter: true },
          { headerName: 'Created at', field: 'createdAt', sortable: true, filter: true },
        ]}
        rowData={data?.audits?.nodes}
      />
    </div>
  );
}
