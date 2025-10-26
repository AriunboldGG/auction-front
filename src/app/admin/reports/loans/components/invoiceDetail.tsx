import React from 'react';
import { t } from '@lingui/core/macro';
import { Col, Modal, Row } from 'antd';

import PaymentsForInvoice from '@/app/[locale]/backoffice/loans/components/payments';
import Penalties from '@/app/[locale]/backoffice/loans/components/penalties';

type Props = {
  id: string | undefined;
  close: () => void;
};

export default function InvoiceDetail({ id, close }: Props) {
  return (
    <Modal open onCancel={close} footer={false} width="1600px">
      <Row gutter={30}>
        <Col span={10}>
          <h1>{t`Penalties`}</h1>
          <Penalties invoiceId={id} />
        </Col>
        <Col span={14}>
          <h1>{t`Payments`}</h1>
          <PaymentsForInvoice invoiceId={id} />
        </Col>
      </Row>
    </Modal>
  );
}
