import React from 'react';
import { t } from '@lingui/core/macro';
import { Modal, Tabs } from 'antd';

import BankTransactionsForInvoice from '@/app/[locale]/backoffice/loans/components/bankTransactions';
import PaymentsForInvoice from '@/app/[locale]/backoffice/loans/components/payments';
import Penalties from '@/app/[locale]/backoffice/loans/components/penalties';

type Props = {
  id: string | undefined;
  close: () => void;
};

export default function InvoiceDetail({ id, close }: Props) {
  return (
    <Modal open onCancel={close} footer={false} width="1600px">
      <Tabs
        defaultActiveKey="1"
        type="card"
        items={[
          { label: t`Penalties`, key: '2', children: id && <Penalties invoiceId={id} /> },
          { label: t`Payments`, key: '1', children: id && <PaymentsForInvoice invoiceId={id} /> },
          { label: t`Bank transactions`, key: '3', children: id && <BankTransactionsForInvoice invoiceId={id} /> },
        ]}
      />
    </Modal>
  );
}
