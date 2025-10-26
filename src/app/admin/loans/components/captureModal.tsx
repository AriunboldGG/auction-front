import React from 'react';
import { Textarea } from '@headlessui/react';
import { t } from '@lingui/core/macro';
import { Form, InputNumber, Modal, notification } from 'antd';

import { useCaptureManualMutation } from '@/gql/mutation/loan/invoice/captureManual.generated';
import { required } from '@/utils/rules';

type Props = {
  close: () => void;
  invoiceId: string;
};

export default function CaptureModal({ close, invoiceId }: Props) {
  const [refund, { loading }] = useCaptureManualMutation();
  const [form] = Form.useForm();
  return (
    <Modal open onCancel={() => close()} okButtonProps={{ loading }} onOk={() => form.submit()}>
      <Form
        layout="vertical"
        form={form}
        onFinish={(variables) => {
          refund({ variables: { input: { id: invoiceId as string, ...variables } } }).then(() => {
            notification.success({ message: t`Capture success` });
          });
          close();
        }}
      >
        <Form.Item name="amount" rules={[required]} label={t`Amount`}>
          <InputNumber
            className="w-full"
            placeholder={t`Amount`}
            formatter={(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
            parser={(value) => value?.replace(/(,*)/g, '') || ''}
          />
        </Form.Item>
        <Form.Item name="note" label={t`Note`}>
          <Textarea className="w-full" rows={5} placeholder={t`Note`} />
        </Form.Item>
      </Form>
    </Modal>
  );
}
