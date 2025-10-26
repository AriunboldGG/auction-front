'use client';

import React from 'react';
import { t } from '@lingui/core/macro';

import { RenderStatusAsTag } from '@/app/[locale]/backoffice/settlements/components/transfer_enum';
import AgGridSimple from '@/components/ag-grid/AgGridSimple';
import { BankTransferStatus, Settlement } from '@/gql/graphql';
import { formatGidToInt, formatMoney } from '@/utils/helper';

export function SettlementTransfersGrid({ settlement }: { settlement: Settlement }) {
  return (
    <>
      <AgGridSimple
        className="w-full rounded-lg bg-white text-sm shadow"
        components={[RenderStatusAsTag]}
        rowData={settlement.bankTransfers?.nodes}
        paginationPageSize={20}
        grandTotalRow="bottom"
        columnDefs={[
          {
            headerName: '№',
            field: 'id',
            valueGetter: 'node.rowIndex + 1',
            valueFormatter: (params) => (params.node?.rowIndex! + 1).toString(),
            filter: false,
            headerClass: 'text-black-2 font-bold',
            cellClass: 'justify-start ml-2',
            maxWidth: 80,
          },
          {
            field: 'id',
            headerName: t`Transfer id`,
            type: 'number',
            suppressMovable: true,
            suppressAutoSize: true,
            flex: 1,
            minWidth: 150,
            maxWidth: 300,
            valueGetter: ({ data }) => (data?.id ? formatGidToInt(data.id) : 0),
            suppressSizeToFit: true,
            headerClass: 'text-center text-black-2 font-bold',
            cellClass: 'justify-center',
          },
          {
            field: 'number',
            headerName: t`Transfer number`,
            type: 'text',
            suppressMovable: true,
            suppressAutoSize: true,
            flex: 1,
            minWidth: 150,
            maxWidth: 300,
            suppressSizeToFit: true,
            headerClass: 'text-center text-black-2 font-bold',
            cellClass: 'justify-center',
          },
          {
            field: 'status',
            headerName: t`Status`,
            type: 'text',
            suppressMovable: true,
            suppressAutoSize: true,
            filter: 'agSetColumnFilter',
            cellRenderer: ({ value }: { value: BankTransferStatus }) => RenderStatusAsTag(value),
            filterParams: {
              newRowsAction: 'keep',
              values: Object.values(BankTransferStatus),
            },
            flex: 1,
            minWidth: 150,
            maxWidth: 300,
            suppressSizeToFit: true,
            headerClass: 'text-center text-black-2 font-bold',
            cellClass: 'justify-center',
          },
          {
            field: 'amount',
            type: 'number',
            headerName: t`Transaction amount`,
            valueGetter: ({ data }) => data?.amount ?? 0,
            valueFormatter: ({ value }) => formatMoney(value),
            suppressMovable: true,
            suppressAutoSize: true,
            flex: 1,
            minWidth: 150,
            maxWidth: 300,
            suppressSizeToFit: true,
            headerClass: 'text-center text-black-2 font-bold',
            cellClass: 'justify-start',
          },
          {
            type: 'text',
            headerName: 'Сүүлийн гүйлгээ: банкны хариу',
            valueGetter: ({ data }) => data?.response,
          },
          {
            field: 'bankCode',
            headerName: t`Bank code`,
            type: 'text',
            suppressMovable: true,
            suppressAutoSize: true,
            flex: 1,
            minWidth: 150,
            maxWidth: 300,
            suppressSizeToFit: true,
            headerClass: 'text-center text-black-2 font-bold',
          },
          {
            field: 'accountName',
            headerName: t`Account name`,
            type: 'text',
            suppressMovable: true,
            suppressAutoSize: true,
            flex: 1,
            minWidth: 150,
            maxWidth: 300,
            suppressSizeToFit: true,
            headerClass: 'text-center text-black-2 font-bold',
          },
          {
            field: 'accountNumber',
            headerName: t`Account number`,
            type: 'text',
            suppressMovable: true,
            suppressAutoSize: true,
            flex: 1,
            minWidth: 150,
            maxWidth: 300,
            suppressSizeToFit: true,
            headerClass: 'text-center text-black-2 font-bold',
          },
          {
            field: 'description',
            headerName: t`Description`,
            type: 'text',
            suppressMovable: true,
            suppressAutoSize: true,
            flex: 1,
            minWidth: 150,
            maxWidth: 300,
            suppressSizeToFit: true,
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
            suppressMovable: true,
            suppressAutoSize: true,
            flex: 1,
            minWidth: 150,
            maxWidth: 300,
            suppressSizeToFit: true,
            headerClass: 'text-center text-black-2 font-bold',
          },
        ]}
        pagination={true}
        blockLoadDebounceMillis={50}
        styleHeight="100%"
        domLayout="autoHeight"
      />
    </>
  );
}
