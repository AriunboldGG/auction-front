import React from 'react';
import { t } from '@lingui/core/macro';

import AgGridSimple from '@/components/ag-grid/AgGridSimple';
import { GetUserQuery } from '@/gql/query/user/getUser.generated';
type UserStatProps = {
  data: Extract<GetUserQuery['user'], { __typename?: 'User' }> | null;
};

export default function userBankAccounts({ data }: UserStatProps) {
  return (
    <div>
      <AgGridSimple
        columnDefs={[
          { headerName: 'No', field: 'id', valueGetter: 'node.rowIndex + 1', sortable: false, filter: false },
          // { headerName: 'ID', field: 'id', sortable: true, filter: true },
          { headerName: t`Name`, field: 'name', sortable: true, filter: true },
          { headerName: t`Number`, field: 'number', sortable: true, filter: true },
          { headerName: t`Is default`, field: 'isDefault', sortable: true, filter: true },
          { headerName: t`Active`, field: 'isActive', sortable: true, filter: true },
          { headerName: t`isConfirm`, field: 'isConfirm', sortable: true, filter: true },
        ]}
        rowData={data?.bankAccounts}
      />
    </div>
  );
}
