import React from 'react';
import { t } from '@lingui/core/macro';
import { Button, Col, Descriptions, Form, Input, InputNumber, Modal, notification, Row, Skeleton } from 'antd';

import UserFiatTransactions from '@/app/[locale]/backoffice/clients/components/fiatTransactions';
import { useFiatWithdrawMutation } from '@/gql/mutation/wallet/fiat/withdraw.generated';
import { useGetUserFiatWalletQuery } from '@/gql/query/wallet/userFiat.generated';
import { formatMoney } from '@/utils/helper';

type Props = {
  id: string;
};
export default function UserFiatWallet({ id }: Props) {
  const { data, loading, refetch } = useGetUserFiatWalletQuery({ variables: { id } });
  const [withdraw, { loading: withdrawing }] = useFiatWithdrawMutation();
  const [show, setShow] = React.useState(false);
  const [form] = Form.useForm();

  const fiatWallet = data?.user?.__typename === 'User' ? data.user.fiatWallet : null;

  if (loading || !fiatWallet) return <Skeleton />;

  return (
    <>
      <Row gutter={20}>
        <Col span={8}>
          <Descriptions layout="vertical" bordered title={fiatWallet?.name} column={1}>
            <Descriptions.Item label={t`Account`}>{fiatWallet?.account}</Descriptions.Item>
            <Descriptions.Item label={t`Balance`}>{formatMoney(fiatWallet?.balance)}</Descriptions.Item>
            <Descriptions.Item label={t`Available amount`}>{formatMoney(fiatWallet?.availableAmount)}</Descriptions.Item>
            <Descriptions.Item label={t`Status`}>{fiatWallet?.status}</Descriptions.Item>
            <Descriptions.Item>
              <Button type="primary" onClick={() => setShow(true)}>{t`Withdraw`}</Button>
            </Descriptions.Item>
          </Descriptions>
        </Col>
        <Col span={16}>
          <UserFiatTransactions id={fiatWallet?.id as string} reload={refetch} />
        </Col>
      </Row>
      {show && (
        <Modal
          open
          onOk={form.submit}
          okText={t`Withdraw`}
          cancelText={t`Cancel`}
          okButtonProps={{ loading: withdrawing }}
          onCancel={() => setShow(false)}
        >
          <Form
            initialValues={{ id: fiatWallet!.id, message: '', description: '', amount: fiatWallet?.balance }}
            layout="vertical"
            form={form}
            onFinish={(values) => {
              withdraw({ variables: { input: { id: fiatWallet!.id, ...values } } }).then(() => {
                notification.success({ message: t`Withdraw success` });
                setShow(false);
                refetch();
              });
            }}
          >
            <Form.Item name="amount" label={t`Amount`}>
              <InputNumber className="w-full" placeholder={t`Amount`} min={1} max={fiatWallet?.balance} />
            </Form.Item>
            <Form.Item name="description" label={t`Transaction description`} rules={[{ required: true }]}>
              <Input.TextArea rows={5} placeholder={t`Transaction description`} />
            </Form.Item>
            <Form.Item name="message" label={t`Audit message`} rules={[{ required: true }]}>
              <Input.TextArea rows={5} placeholder={t`Audit message`} />
            </Form.Item>
          </Form>
        </Modal>
      )}
    </>
  );
}
