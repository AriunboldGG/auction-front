import React from 'react';
import { ICellRendererParams } from '@ag-grid-community/core';
import { t } from '@lingui/core/macro';
import { Empty, Tag } from 'antd';

import AgGridSimple from '@/components/ag-grid/AgGridSimple';
import { GetUserQuery } from '@/gql/query/user/getUser.generated';

type UserStatProps = {
  data: Extract<GetUserQuery['user'], { __typename?: 'User' }> | null;
};

const headerCellStyle = {
  textAlign: 'center',
  color: 'black',
  // fontWeight: 'bold',
  borderRight: '1px solid #f0f0f0',
  fontSize: '12px',
  backgroundColor: '#ffffff',
};

export default function UserSalary({ data }: UserStatProps) {
  const rowData = data?.danCitizenSalaryInfos?.nodes || [];
  const getColor = (year: number) => {
    if (year === 2022) return 'red';
    if (year === 2023) return 'green';
    if (year === 2024) return 'blue';
    if (year === 2025) return 'orange';

    // Define more rules if needed
    return 'gray'; // default color
  };

  const renderYear = ({ value }: ICellRendererParams) => {
    const color = getColor(value);
    return <Tag color={color}>{value}</Tag>;
  };

  // @ts-ignore
  const renderMonth = ({ value, data: monthData }: ICellRendererParams) => {
    const color = getColor(monthData.year);
    return <Tag color={color}>{value}</Tag>;
  };

  return (
    <div key="user-salary" style={{ width: '100%', height: '100%' }}>
      {rowData.length === 0 ? (
        <Empty description={t`No data`} />
      ) : (
        <div style={{ width: '100%', height: '100%' }}>
          <AgGridSimple
            components={[renderYear]}
            domLayout="autoHeight"
            pagination={true}
            columnDefs={[
              {
                headerName: 'No',
                field: 'id',
                valueGetter: 'node.rowIndex + 1',
                sortable: false,
                filter: false,
                headerClass: 'custom-header',
                cellStyle: headerCellStyle,
              },
              {
                headerName: 'Байгууллага',
                field: 'orgName',
                sortable: true,
                filter: true,
                headerClass: 'custom-header',
                cellStyle: headerCellStyle,
              },
              {
                headerName: 'Он',
                field: 'year',
                sortable: true,
                filter: true,
                headerClass: 'custom-header',
                cellStyle: headerCellStyle,
                cellRenderer: renderYear,
              },
              {
                headerName: 'Сар',
                field: 'month',
                sortable: true,
                filter: true,
                headerClass: 'custom-header',
                cellStyle: headerCellStyle,
                cellRenderer: renderMonth,
              },
              {
                headerName: 'Цалингийн хэмжээ',
                field: 'salaryAmount',
                sortable: true,
                filter: true,
                headerClass: 'custom-header',
                valueFormatter: (params) => (params.value ? '*,****,****' : ''),
                cellStyle: headerCellStyle,
              },
              {
                headerName: 'НДШ',
                field: 'salaryFee',
                sortable: true,
                filter: true,
                headerClass: 'custom-header',
                valueFormatter: (params) => (params.value ? '*,****,****' : ''),
                // valueFormatter: (params) => formatMoney(params.value) || '',
                cellStyle: headerCellStyle,
              },
            ]}
            rowData={rowData}
          />
        </div>
      )}
    </div>
  );
}
