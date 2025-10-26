import React, { useState } from 'react';
import { ICellRendererParams } from '@ag-grid-community/core';
import { t } from '@lingui/core/macro';
import { Button } from 'antd';

import CaptureModal from '@/app/[locale]/backoffice/loans/components/captureModal';
import { cellRenderInvoiceStatus } from '@/app/[locale]/backoffice/loans/components/cellRenderer';
import InvoiceDetail from '@/app/[locale]/backoffice/loans/components/invoiceDetail';
import InvoiceRefundModal from '@/app/[locale]/backoffice/loans/components/refundModal';
import AgGridSimple from '@/components/ag-grid/AgGridSimple';
import { InvoiceStatus } from '@/gql/graphql';
import { GetLoanByIdQuery } from '@/gql/query/loan/getLoanById.generated';
import { filterOptions } from '@/utils/helpers';

type Props = {
  loan: Extract<GetLoanByIdQuery['loan'], { __typename?: 'LoanRegular' }>;
};

export default function Invoices({ loan }: Props) {
  const [modal, setModal] = useState<{ id: string; modal: 'invoice' | 'refund' | 'capture' } | undefined>(undefined);

  const find_invoice = (id: string) => loan?.invoices?.filter((item) => item.id === id)[0];

  const renderButton = ({ value }: ICellRendererParams) => {
    if (!find_invoice(value)?.canRefund) return null;
    return (
      <Button type="primary" size="small" onClick={() => setModal({ id: value, modal: 'refund' })}>
        {t`Refund`}
      </Button>
    );
  };

  const renderCaptureButton = ({ value }: ICellRendererParams) => {
    if (find_invoice(value)?.status !== InvoiceStatus.Pending) return null;
    return (
      <Button type="primary" size="small" onClick={() => setModal({ id: value, modal: 'capture' })}>
        {t`Capture manual`}
      </Button>
    );
  };

  const renderNumber = ({ value }: ICellRendererParams) => (
    <button className="font-bold text-brandBlue" onClick={() => setModal({ id: value, modal: 'invoice' })}>
      {value}
    </button>
  );

  return (
    <>
      <AgGridSimple
        defaultColDef={{
          floatingFilter: true,
          sortable: true,
          resizable: true,
          flex: 1,
          filter: 'agTextColumnFilter',
          cellEditor: 'agTextCellEditor',
          filterParams: { newRowsAction: 'keep', filterOptions },
          headerClass: 'text-center text-black-2 font-bold',
        }}
        onFirstDataRendered={(params) => params.api.autoSizeAllColumns()}
        autoSizeStrategy={{ type: 'fitCellContents' }}
        cellSelection
        styleHeight="calc(100vh - 400px)"
        paginationPageSize={20}
        colState="invoices.all"
        rowHeight={40}
        paginationPageSizeSelector={[20, 50, 100]}
        columnDefs={[
          { headerName: 'ID', field: 'id', type: 'gid', width: 100 },
          { headerName: t`Number`, field: 'number', width: 120, cellClass: 'fc', cellRenderer: renderNumber },
          { headerName: t`Amount`, field: 'initialAmount', type: ['number', 'money'], width: 150 },
          { headerName: t`Paid amount`, field: 'paidAmount', type: ['number', 'money'], width: 150 },
          { headerName: t`Total penalty`, field: 'totalPenalty', type: ['number', 'money'], width: 150 },
          { headerName: t`Paid penalty`, field: 'totalPaidPenalty', type: ['number', 'money'], width: 150 },
          { headerName: t`Balance`, field: 'balance', type: ['number', 'money'], width: 150 },
          { headerName: t`Status`, field: 'status', cellRenderer: cellRenderInvoiceStatus, filter: 'agSetColumnFilter' },
          { headerName: t`Pay date`, field: 'payDate', type: 'date' },
          { headerName: t`Paid at`, field: 'paidAt', type: 'date' },
          { headerName: t`Note`, type: 'text', field: 'preferences.note' },
          { headerName: t`Refund`, field: 'id', cellRenderer: renderButton, filter: false },
          { headerName: t`Capture manual`, field: 'id', cellRenderer: renderCaptureButton, filter: false },
          { headerName: t`Created at`, field: 'createdAt', type: 'date' },
          { headerName: t`Updated at`, field: 'updatedAt', type: 'date' },
        ]}
        rowData={loan?.invoices}
      />

      {modal?.modal === 'invoice' && <InvoiceDetail id={modal.id} close={() => setModal(undefined)} />}
      {modal?.modal === 'refund' && <InvoiceRefundModal close={() => setModal(undefined)} loan={loan} invoiceId={modal.id} />}
      {modal?.modal === 'capture' && <CaptureModal close={() => setModal(undefined)} invoiceId={modal.id} />}
    </>
  );
}
