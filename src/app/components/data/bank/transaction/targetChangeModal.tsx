import { useState } from 'react';
i
import { Descriptions, Form, Modal, notification } from 'antd';

import { SelectInvoice } from '@/components/form/fields/SelectInvoice';
import { useAssignBankTransactionMutation } from '@/gql/mutation/bank/transaction/changeTarget.generated';
import { useGetBankTransactionQuery } from '@/gql/query/bank/transaction/getTransaction.generated';
import { formatMoney } from '@/utils/helper';

type Props = {
  id: string;
  close: () => void;
};
export default function TargetChangeModal({ id, close }: Props) {
  const { data, loading } = useGetBankTransactionQuery({
    variables: { id: id! },
  });
  const [change, { loading: changing }] = useAssignBankTransactionMutation();
  const [targetId, setTargetId] = useState<string>('');
  const transaction = data?.bankTransaction?.__typename === 'BankTransaction' ? data?.bankTransaction : undefined;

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
      <Descriptions bordered title={t`Transaction detail`} layout="horizontal">
        <Descriptions.Item label={t`CGW account`} span={12}>
          <span>{transaction?.cgw?.transferAccount}</span>
        </Descriptions.Item>
        <Descriptions.Item label={t`Amount`} span={12}>
          <span>{formatMoney(transaction?.amount)}</span>
        </Descriptions.Item>
      </Descriptions>
      <Form.Item label={t`Invoice number`} layout="vertical" className="mt-4">
        <SelectInvoice onSelectItem={(val) => setTargetId(val)} />
      </Form.Item>
    </Modal>
  );
}
