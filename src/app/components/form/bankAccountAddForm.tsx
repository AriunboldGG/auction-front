import { useState } from 'react';
i
import { Button, Checkbox, Form, Input, Modal, notification, Select } from 'antd';

import { useBankAccountCreateMutation } from '@/gql/mutation/bankAccount/bankAccountCreate.generated';
import { useCheckBankAccountMutation } from '@/gql/query/bank/cgw/checkAccount.generated';
import { GetBanksQuery, useGetBanksQuery } from '@/gql/query/bank/getBanks.generated';
import { required } from '@/utils/rules';

// if create account call this component like this <BankAccountAddForm close={close} account={{ ownerId: GlobalID }} />

type Props = {
  close: () => void;
  ownerId?: string;
};

export default function BankAccountAddForm({ close, ownerId }: Props) {
  const [check, { loading: checking }] = useCheckBankAccountMutation();
  const [bank, setBank] = useState<GetBanksQuery['banks']['nodes'][0]>();
  const [form] = Form.useForm();
  const { data, loading } = useGetBanksQuery();
  const [create, { loading: creating }] = useBankAccountCreateMutation();
  return (
    <Modal
      open
      title={t`Add bank account`}
      onCancel={close}
      onOk={() => form.submit()}
      okText={t`Add account`}
      cancelText={t`Cancel`}
      okButtonProps={{ loading: creating }}
    >
      <Form
        form={form}
        initialValues={{
          bankId: null,
          number: '',
          name: '',
          isDefault: false,
          isConfirm: false,
          isActive: true,
        }}
        layout="vertical"
        onFinish={(variables) => {
          create({
            variables: {
              input: { ownerId: ownerId, ...variables },
            },
          }).then(() => {
            notification.success({ message: t`Bank account added` });
            close();
          });
        }}
      >
        <Form.Item name="bankId" label={t`Bank`} rules={[required]}>
          <Select placeholder={t`Select bank`} loading={loading}>
            {data?.banks.nodes.map((b) => (
              <Select.Option key={b.id} value={b.id}>
                <span className="block" onClick={() => setBank(b)}>
                  {b.name}
                </span>
              </Select.Option>
            ))}
          </Select>
        </Form.Item>
        <Form.Item name="number" label={t`Account number`} rules={[required]}>
          <Input
            placeholder={t`Account number`}
            suffix={
              <Button
                loading={checking}
                onClick={() => {
                  check({
                    variables: {
                      input: {
                        bankCode: bank?.code,
                        accountNumber: form.getFieldValue('number'),
                        ownerType: 'Merchant::Merchant',
                      },
                    },
                  }).then((r) => {
                    form.setFieldValue('name', r?.data?.checkAccountName);
                  });
                }}
              >
                {t`Check`}
              </Button>
            }
          />
        </Form.Item>
        <Form.Item name="name" label={t`Name`} rules={[required]}>
          <Input placeholder={t`Account name`} className="mb-5" />
        </Form.Item>
        <Form.Item name="isDefault">
          <Checkbox
            onChange={(e) => {
              form.setFieldValue('isDefault', e.target.checked);
            }}
          >{t`Make default`}</Checkbox>
        </Form.Item>
        <Form.Item name="isConfirm">
          <Checkbox
            onChange={(e) => {
              form.setFieldValue('isConfirm', e.target.checked);
            }}
          >{t`Confirmed`}</Checkbox>
        </Form.Item>
        <Form.Item name="isActive">
          <Checkbox
            onChange={(e) => {
              form.setFieldValue('isActive', e.target.checked);
            }}
          >{t`Active`}</Checkbox>
        </Form.Item>
      </Form>
    </Modal>
  );
}
