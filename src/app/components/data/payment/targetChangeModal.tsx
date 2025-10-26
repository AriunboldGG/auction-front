import { useState } from 'react';
i
import { Descriptions, Form, Modal, notification } from 'antd';

import { SelectInvoice } from '@/components/form/fields/SelectInvoice';
import { useAssignPaymentMutation } from '@/gql/query/payment/payment/changeTarget.generated';
import { usePaymentPaymentQuery } from '@/gql/query/payment/payment/payment.generated';
import { formatGidToInt, formatMoney } from '@/utils/helper';

type Props = {
  id: string;
  close: () => void;
};
export default function PaymentTargetChange({ id, close }: Props) {
  const { data, loading } = usePaymentPaymentQuery({
    variables: { id: id! },
  });
  const [change, { loading: changing }] = useAssignPaymentMutation();
  const [targetId, setTargetId] = useState<string>('');
  const payment = data?.paymentPayment?.__typename === 'Payment' ? data?.paymentPayment : undefined;

  if (loading) return <></>;

  return (
    <Modal
      open
      onCancel={() => close()}
      loading={loading}
      onOk={() =>
        change({ variables: { input: { targetId: targetId, id: id } } }).then(() => {
          notification.success({ message: t`Target changed successfully` });
          close();
        })
      }
      okButtonProps={{ loading: changing }}
    >
      <Descriptions bordered title={t`payment detail`} layout="horizontal">
        <Descriptions.Item label={t`Amount`} span={12}>
          <span>{formatMoney(payment?.amount)}</span>
        </Descriptions.Item>
        <Descriptions.Item label={t`State`} span={12}>
          <span>{payment?.state}</span>
        </Descriptions.Item>
        <Descriptions.Item label={t`Owner type`} span={12}>
          <span>{payment?.ownerType}</span>
        </Descriptions.Item>
        <Descriptions.Item label={t`Owner id`} span={12}>
          <span>{formatGidToInt(payment?.ownerId as string)}</span>
        </Descriptions.Item>
      </Descriptions>
      <Form.Item label={t`Invoice number`} layout="vertical" className="mt-4">
        <SelectInvoice onSelectItem={(val) => setTargetId(val)} />
      </Form.Item>
    </Modal>
  );
}
