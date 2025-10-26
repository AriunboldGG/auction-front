import React, { useState } from 'react';
import { ICellRendererParams } from '@ag-grid-community/core';
import { t } from '@lingui/core/macro';
import { Button, Modal, notification, Popover, Select, Skeleton, Tabs } from 'antd';

import { renderTransactionStatus, renderTypeCode } from '@/app/[locale]/backoffice/clients/components/cellRenderer';
import { cellRenderPaymentStatus, cellRenderPenaltyStatus } from '@/app/[locale]/backoffice/loans/components/cellRenderer';
import Invoices from '@/app/[locale]/backoffice/loans/components/invoices';
import LoanInfo from '@/app/[locale]/backoffice/loans/components/loan';
import AgGridSimple from '@/components/ag-grid/AgGridSimple';
import TargetChangeModal from '@/components/data/bank/transaction/targetChangeModal';
import PaymentTargetChange from '@/components/data/payment/targetChangeModal';
import PreHighlight from '@/components/template/PreHighlight';
import { PenaltyStatus } from '@/gql/graphql';
import { usePenaltyChangeStatusMutation } from '@/gql/mutation/penalty/changeStatus.generated';
import { useGetLoanByIdQuery } from '@/gql/query/loan/getLoanById.generated';
import { usePaymentCaptureMutation } from '@/gql/query/payment/payment/capture.generated';
import { usePaymentResponseQuery } from '@/gql/query/payment/payment/paymentResponse.generated';
import { filterOptions } from '@/utils/helpers';
// import { usePaymentPaymentQuery } from '@/gql/query/payment/payment/payment.generated';

type Props = {
  close: () => void;
  id: string | undefined;
};

export default function LoanDetailModal({ id, close }: Props) {
  const { data, loading } = useGetLoanByIdQuery({
    variables: { id: id!, transactions: true, penalty: true, payment: true, audit: true },
  });
  const loan = data?.loan?.__typename === 'LoanRegular' ? data?.loan : undefined;
  const [penaltyUpdate, { loading: penaltyUpdating }] = usePenaltyChangeStatusMutation();
  const [penaltyStatus, setPenaltyStatus] = useState<PenaltyStatus>();
  const [transactionId, setTransactionId] = useState<string>('');
  const [paymentId, setPaymentId] = useState<string>('');

  const renderPenaltyAction = ({ data: penaltyData }: ICellRendererParams) => (
    <div>
      <Select placeholder={t`Choose status`} onChange={(val) => setPenaltyStatus(val)}>
        <Select.Option value={PenaltyStatus.Paid}>{PenaltyStatus.Paid}</Select.Option>
        <Select.Option value={PenaltyStatus.Pending}>{PenaltyStatus.Pending}</Select.Option>
        <Select.Option value={PenaltyStatus.Cancelled}>{PenaltyStatus.Cancelled}</Select.Option>
      </Select>
      <Button
        loading={penaltyUpdating}
        onClick={() => penaltyUpdate({ variables: { input: { id: penaltyData.id, status: penaltyStatus } } })}
      >{t`Submit`}</Button>
    </div>
  );

  const transactionButton = ({ data: transaction }: ICellRendererParams) => (
    <Button onClick={() => setTransactionId(transaction.id)}>{t`Change target`}</Button>
  );

  const paymentButton = ({ data: payment }: ICellRendererParams) => (
    <Button danger type="dashed" onClick={() => setPaymentId(payment.id)}>{t`Change target`}</Button>
  );

  return (
    <>
      <Modal onCancel={close} open width="90%" footer={false}>
        {loading && <Skeleton />}
        <Tabs
          defaultActiveKey="2"
          type="card"
          items={[
            { label: t`Loan Info`, key: '1', children: loan && <LoanInfo loan={loan} /> },
            { label: t`Invoices (${loan?.invoices?.length})`, key: '2', children: loan && <Invoices loan={loan} /> },
            {
              label: t`Payments (${loan?.payments?.length})`,
              key: '3',
              children: loan && (
                <AgGridSimple
                  defaultColDef={defaultColDef}
                  cellSelection
                  styleHeight="calc(100vh - 400px)"
                  paginationPageSize={20}
                  onFirstDataRendered={(params) => params.api.autoSizeAllColumns()}
                  colState="loan_details.all"
                  rowHeight={40}
                  paginationPageSizeSelector={[20, 50, 100]}
                  columnDefs={[
                    { headerName: t`Change target`, cellRenderer: paymentButton, pinned: 'left' },
                    { headerName: 'ID', field: 'id', type: 'gid', width: 100 },
                    { headerName: t`Check`, field: 'id', cellRenderer: SeePaymentSourceBtn, filter: false },
                    { headerName: t`Number`, field: 'number' },
                    { headerName: t`Amount`, field: 'amount', type: ['number', 'mnt'] },
                    { headerName: t`State`, field: 'state', cellRenderer: cellRenderPaymentStatus, filter: 'agSetColumnFilter' },
                    { headerName: t`Method`, field: 'method.name', filter: 'agSetColumnFilter' },
                    { headerName: t`Fee`, field: 'methodFee', type: ['number', 'mnt'] },
                    {
                      headerName: 'Invoice',
                      field: 'targetId',
                      valueGetter: ({ data: d }) => {
                        const inv = loan?.invoices?.find((i) => i.id === d?.targetId);
                        return inv?.number;
                      },
                      filter: 'agSetColumnFilter',
                    },
                    { headerName: t`Created at`, field: 'createdAt', type: 'date' },
                    { headerName: t`Updated at`, field: 'updatedAt', type: 'date' },
                  ]}
                  rowData={loan.payments}
                />
              ),
            },
            {
              label: t`Bank Transactions (${loan?.bankTransactions?.length})`,
              key: '4',
              children: loan && (
                <AgGridSimple
                  defaultColDef={defaultColDef}
                  cellSelection
                  onFirstDataRendered={(params) => params.api.autoSizeAllColumns()}
                  styleHeight="calc(100vh - 400px)"
                  paginationPageSize={20}
                  paginationPageSizeSelector={[20, 50, 100]}
                  columnDefs={[
                    { headerName: 'ID', field: 'id', type: 'gid', width: 100, flex: 0 },
                    { headerName: t`Ref`, field: 'ref' },
                    { headerName: t`Amount`, field: 'amount', type: ['number', 'mnt'] },
                    { headerName: t`Account`, field: 'account', filter: 'agSetColumnFilter' },
                    { headerName: t`Description`, field: 'description' },
                    { headerName: t`Is credit`, field: 'isCredit', type: 'boolean' },
                    {
                      headerName: 'Invoice',
                      field: 'targetId',
                      valueGetter: ({ data: d }) => loan?.invoices?.find((i) => i.id === d?.targetId)?.number,
                      filter: 'agSetColumnFilter',
                    },
                    { headerName: t`Transaction at`, field: 'transactionDate', type: 'date' },
                    { cellRenderer: transactionButton },
                  ]}
                  rowData={loan.bankTransactions}
                />
              ),
            },
            {
              label: t`Penalties (${loan?.penalties?.length})`,
              key: '5',
              children: loan && (
                <AgGridSimple
                  defaultColDef={defaultColDef}
                  cellSelection
                  styleHeight="calc(100vh - 400px)"
                  onFirstDataRendered={(params) => params.api.autoSizeAllColumns()}
                  paginationPageSize={20}
                  paginationPageSizeSelector={[20, 50, 100]}
                  columnDefs={[
                    { headerName: 'ID', field: 'id', type: 'gid', width: 100, flex: 0 },
                    { headerName: t`Amount`, field: 'amount', type: ['number', 'money'], width: 150 },
                    { headerName: t`Paid amount`, field: 'paidAmount', type: ['number', 'money'], width: 150 },
                    { headerName: t`Balance`, field: 'balance', type: ['number', 'money'], width: 150 },
                    {
                      headerName: t`Status`,
                      field: 'status',
                      cellRenderer: cellRenderPenaltyStatus,
                      filter: 'agSetColumnFilter',
                      cellClass: 'fc',
                    },
                    { headerName: t`Category`, field: 'category', filter: 'agSetColumnFilter', cellClass: 'fc' },
                    {
                      headerName: 'Invoice',
                      field: 'invoiceId',
                      valueGetter: ({ data: d }) => loan?.invoices?.find((i) => i.id === d?.invoiceId)?.number,
                      filter: 'agSetColumnFilter',
                    },
                    { headerName: t`Penalty date`, field: 'penaltyDate', type: 'date' },
                    { headerName: t`Paid at`, field: 'paidAt', type: 'date' },
                    { headerName: t`Created at`, field: 'createdAt', type: 'date' },
                    { cellRenderer: renderPenaltyAction, filter: false, sortable: false },
                  ]}
                  rowData={loan.penalties}
                />
              ),
            },
            {
              label: t`Wallet transactions (${loan?.walletTransactions?.length})`,
              key: '6',
              children: loan && (
                <AgGridSimple
                  defaultColDef={defaultColDef}
                  cellSelection
                  onFirstDataRendered={(params) => params.api.autoSizeAllColumns()}
                  styleHeight="calc(100vh - 400px)"
                  paginationPageSize={20}
                  paginationPageSizeSelector={[20, 50, 100]}
                  columnDefs={[
                    { headerName: t`ID`, field: 'id', type: 'gid', width: 100 },
                    { headerName: t`Number`, field: 'number' },
                    { headerName: t`Wallet name`, field: 'wallet.name', width: 300 },
                    { headerName: t`Currency`, field: 'wallet.currency' },
                    { headerName: t`Type`, field: 'typeCode', cellRenderer: renderTypeCode, filter: 'agSetColumnFilter' },
                    { headerName: t`Description`, field: 'description' },
                    { headerName: t`Category`, field: 'category' },
                    { headerName: t`Amount`, field: 'amount', type: ['number', 'money'] },
                    {
                      headerName: t`Status`,
                      field: 'status',
                      cellRenderer: renderTransactionStatus,
                      filter: 'agSetColumnFilter',
                    },
                    { headerName: t`Due date`, field: 'dueDate', sort: 'desc', type: 'date' },
                  ]}
                  rowData={loan.walletTransactions}
                />
              ),
            },
            { label: t`Audit`, key: '7', children: loan && <pre>{JSON.stringify(loan.audits, null, 2)}</pre> },
          ]}
        />
      </Modal>
      {transactionId && <TargetChangeModal id={transactionId} close={() => setTransactionId('')} />}
      {paymentId && <PaymentTargetChange id={paymentId} close={() => setPaymentId('')} />}
    </>
  );
}

export function SeePaymentSourceBtn({ value }: ICellRendererParams) {
  const [visible, setVisible] = React.useState(false);
  const { data, loading } = usePaymentResponseQuery({ variables: { id: value }, skip: !value || !visible });
  const [capture, { loading: capturing }] = usePaymentCaptureMutation();
  if (!value) return null;
  return (
    <>
      <Popover
        onOpenChange={(v) => setVisible(v)}
        content={<PreHighlight data={data} style={{ maxHeight: '80vh', overflow: 'auto' }} />}
        trigger="click"
        open={visible && !loading}
      >
        <Button type="default" size="small" variant="outlined" onClick={() => setVisible(!visible)} loading={loading}>
          {t`Check JSON`}
        </Button>
      </Popover>
      <Button
        type="primary"
        className="ml-3"
        loading={capturing}
        size="small"
        onClick={() =>
          capture({ variables: { input: { id: value } } }).then(() => notification.success({ message: t`Payment captured` }))
        }
      >{t`Capture`}</Button>
    </>
  );
}

const defaultColDef = {
  floatingFilter: true,
  sortable: true,
  resizable: true,
  flex: 1,
  filter: 'agTextColumnFilter',
  cellEditor: 'agTextCellEditor',
  filterParams: { newRowsAction: 'keep', filterOptions },
  headerClass: 'text-center text-black-2 font-bold',
};
