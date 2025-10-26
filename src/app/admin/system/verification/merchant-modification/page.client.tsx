'use client';

import React, { useContext, useRef, useState } from 'react';
import { FaRotate } from 'react-icons/fa6';
import { ICellRendererParams } from '@ag-grid-community/core';
import { gql } from '@apollo/client';
import { t } from '@lingui/core/macro';
import { Button } from 'antd';

import MerchantModificationDetail from '@/app/[locale]/backoffice/system/verification/merchant-modification/detail';
import MerchModVerificationForm from '@/app/[locale]/backoffice/system/verification/merchant-modification/form';
import { RenderStatusAsTagForGrid } from '@/app/[locale]/merchant-web/disputes/components/enum_helper';
import GraphGrid, { GraphQuery } from '@/components/ag-grid/GraphGrid';
import PageHeader from '@/components/template/common/PageHeader';
import { VerificationStatus } from '@/gql/graphql';
import { HasPermissionByRoleName } from '@/utils/helper';
import { UserContext } from '@/utils/providers';

import { RoleMatrixEnums } from '../../../../../../../permissions_enum';

export default function MerchantModifications() {
  const { user } = useContext(UserContext);
  const gridRef = useRef<GraphGrid>(null);
  const [verification, setVerification] = useState<any>(null);
  const [showForm, setShowForm] = useState(false);

  const renderNumber = ({ data }: ICellRendererParams) => (
    <Button onClick={() => setVerification(data)} type="link" size="small">
      {data.number}
    </Button>
  );

  return (
    <>
      <PageHeader
        title={t`Merchant modifications`}
        rightSection={
          <div className="flex flex-row gap-3">
            <Button onClick={() => gridRef?.current?.api.refreshServerSide({ purge: true })}>
              <FaRotate />
            </Button>
            {HasPermissionByRoleName(user!, [RoleMatrixEnums['Verification::MerchantRequestBackoffice.create']]) && (
              <Button type="primary" onClick={() => setShowForm(true)}>{t`Create request`}</Button>
            )}
          </div>
        }
      />
      <GraphGrid
        ref={gridRef}
        graphQuery={generateGraphQuery}
        parseResponse={(d) => ({ rows: d.data?.verifications?.nodes, total: d.data?.verifications.totalCount })}
        columnDefs={[
          {
            field: 'number',
            headerName: t`Number`,
            type: 'text',
            cellRenderer: renderNumber,
          },
          {
            field: 'status',
            headerName: t`Status`,
            type: 'text',
            cellRenderer: ({ data }: ICellRendererParams) => RenderStatusAsTagForGrid(data.status),
            filter: 'agSetColumnFilter',
            filterParams: {
              newRowsAction: 'keep',
              values: Object.values(VerificationStatus),
              cellRenderer: (params: any) => RenderStatusAsTagForGrid(params.value),
            },
          },
          {
            field: 'requester.email',
            headerName: t`Requester`,
            graph: 'requester {id firstName lastName email}',
            type: 'text',
          },
          {
            field: 'responder.email',
            headerName: t`Responder`,
            graph: 'responder {id firstName lastName email}',
            type: 'text',
          },
          {
            field: 'preferences',
            headerName: t`Merchant`,
            sortable: false,
            filter: false,
            cellRenderer: ({ value }: ICellRendererParams) => value?.merchant_name,
          },
          {
            field: 'preferences',
            headerName: t`Request reason`,
            sortable: false,
            filter: false,
            cellRenderer: ({ value }: ICellRendererParams) => value?.request_reason,
          },
          {
            field: 'preferences',
            headerName: t`Respond reason`,
            sortable: false,
            filter: false,
            cellRenderer: ({ value }: ICellRendererParams) => value?.respond_reason,
          },
          {
            field: 'createdAt',
            headerName: t`Requested at`,
            type: 'date',
            sortable: true,
            sort: 'desc',
          },
          {
            field: 'respondAt',
            headerName: t`Responded at`,
            type: 'date',
          },
        ]}
        getRowId={(row) => row.data.id}
        cellSelection
        serverSideInitialRowCount={1}
        blockLoadDebounceMillis={50}
        className="w-full"
        style={{}}
        domLayout="autoHeight"
        pagination={true}
        paginationPageSize={20}
      />
      {!!verification && (
        <MerchantModificationDetail
          id={verification.id}
          close={() => {
            setVerification(null);
            gridRef?.current?.api.refreshServerSide({ purge: true });
          }}
        />
      )}
      {showForm && (
        <MerchModVerificationForm
          close={() => {
            setShowForm(false);
            gridRef?.current?.api.refreshServerSide({ purge: true });
          }}
        />
      )}
    </>
  );
}

const generateGraphQuery: GraphQuery = (request, filter, sort, columns) => {
  const customFilter = { type: { eq: 'Verification::MerchantRequestBackoffice' }, ...filter };
  return {
    query: gql`
      query GetVerifications ($first: Int, $offset: Int, $filter: VerificationFilter, $sort: SortFilter) {
        verifications (first: $first, offset: $offset, filter: $filter, sort: $sort) {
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
      filter: customFilter,
      sort: sort,
    },
    fetchPolicy: 'network-only',
  };
};
