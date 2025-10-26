import React, { useState } from 'react';
import { t } from '@lingui/core/macro';
import { Button, Checkbox, Form, Input, message, Select } from 'antd';

import { MerchantField } from '@/components/form/fields';
import { BankSelectField } from '@/components/form/fields/bankSelect';
import { UserField } from '@/components/form/fields/userSelect';
import { useRouter } from '@/components/navigation';
import PageHeader from '@/components/template/common/PageHeader';
import Panel from '@/components/template/common/Panel';
import { useBankAccountCreateMutation } from '@/gql/mutation/bankAccount/bankAccountCreate.generated';
import { useBankAccountUpdateMutation } from '@/gql/mutation/bankAccount/bankAccountUpdate.generated';
import { required } from '@/utils/rules';

type BankAccountProps = {
  // eslint-disable-next-line  @typescript-eslint/no-explicit-any
  bankAccount: any;
};

const ownerTypeOptions = ['Merchant::Merchant', 'User'];

export default function BankAccountForm({ bankAccount }: BankAccountProps) {
  const router = useRouter();
  const [create, { loading: creating }] = useBankAccountCreateMutation({ context: { upload: true } });
  const [update, { loading: updating }] = useBankAccountUpdateMutation({ context: { upload: true } });
  const isUpdate = !!bankAccount?.id;
  const [selectedOwnerType, setSelectedOwnerType] = useState(bankAccount?.ownerType);
  const [selectedOwnerId, setSelectedOwnerId] = useState(bankAccount?.ownerId);

  const [form] = Form.useForm();

  const handleChange = (value: React.SetStateAction<null>) => {
    setSelectedOwnerType(value);
  };

  // eslint-disable-next-line  @typescript-eslint/no-explicit-any
  const submit = (variables: any) => {
    if (isUpdate) {
      update({ variables: { input: variables } }).then(() => {
        router.push('/backoffice/bank/bank-accounts');
        message.success('Bank account successfully updated', 3);
      });
    } else {
      create({ variables: { input: variables } }).then(() => {
        router.push('/backoffice/bank/bank-accounts');
        message.success('Bank account successfully created', 3);
      });
    }
  };

  return (
    <div className="mx-auto w-full xl:w-[960px] 2xl:w-[1200px]">
      <Form
        onFinish={(variables) => submit(variables)}
        layout="vertical"
        className="m-0 p-0"
        initialValues={bankAccount}
        form={form}
      >
        <PageHeader
          title={bankAccount?.id ? 'Edit bank account' : 'Add bank account'}
          hasBackBtn
          rightSection={
            <div className="flex flex-row gap-2">
              <Button onClick={() => router.back()}>Cancel</Button>
              <Button type="primary" htmlType="submit" loading={creating || updating}>
                {isUpdate ? 'Update' : 'Create'}
              </Button>
            </div>
          }
        />
        <Panel hasHeader title="Bank">
          <Form.Item label="Select bank:" name="bankId" rules={[required]}>
            <BankSelectField value={bankAccount?.bank.id ? bankAccount?.bank.id : null} />
          </Form.Item>
        </Panel>
        <hr className="mx-1 my-3 border-secondary" />
        <Panel hasHeader title="Account owner">
          <Form.Item label={t`Owner type`} name="ownerType" rules={[required]}>
            <Select onChange={handleChange}>
              {ownerTypeOptions.map((ownerType, i) => (
                <Select.Option key={i} value={ownerType}>
                  {ownerType}
                </Select.Option>
              ))}
            </Select>
          </Form.Item>
          {selectedOwnerType && (
            <Form.Item name="ownerId" label={t`Select owner`} rules={[required]}>
              {selectedOwnerType === 'Merchant::Merchant' && (
                <div>
                  <MerchantField
                    value={selectedOwnerId}
                    onSelectItem={(merchant) => {
                      if (merchant) {
                        form.setFieldValue('ownerId', merchant.id);
                        setSelectedOwnerId(merchant.id);
                      }
                    }}
                  />
                </div>
              )}
              {selectedOwnerType === 'User' && (
                <div>
                  <UserField
                    value={selectedOwnerId}
                    onSelectItem={(user) => {
                      if (user) {
                        form.setFieldValue('ownerId', user.id);
                        setSelectedOwnerId(user.id);
                      }
                    }}
                  />
                </div>
              )}
            </Form.Item>
          )}
        </Panel>
        <hr className="mx-1 my-3 border-secondary" />
        <Panel hasHeader title="Account fields">
          <Form.Item className="hidden" name="id">
            <Input type="hidden" value={bankAccount?.id} />
          </Form.Item>

          <Form.Item name="name" label={t`Name`} rules={[required]}>
            <Input />
          </Form.Item>
          <Form.Item name="number" label={t`Number`} rules={[required]}>
            <Input />
          </Form.Item>
          <Form.Item name="currency" label={t`Currency`} rules={[required]}>
            <Input />
          </Form.Item>
          <Form.Item valuePropName="checked" name="isActive" label={t`Is active`}>
            <Checkbox checked={bankAccount?.isActive} />
          </Form.Item>
          <Form.Item valuePropName="checked" name="isDefault" label={t`Is default`}>
            <Checkbox checked={bankAccount?.isDefault} />
          </Form.Item>
          <Form.Item valuePropName="checked" name="isConfirmed" label={t`Is confirmed`}>
            <Checkbox checked={bankAccount?.isConfirm} />
          </Form.Item>

          {bankAccount?.id && (
            <div className="my-5 flex text-neutral">
              <p className="mr-10">Created at: {new Date(bankAccount.createdAt).toLocaleString()}</p>
              <p>Updated at: {new Date(bankAccount.updatedAt).toLocaleString()}</p>
            </div>
          )}
        </Panel>
        <div className="mt-5 flex flex-row justify-end gap-2">
          <Button onClick={() => router.back()}>Cancel</Button>
          <Button type="primary" htmlType="submit" loading={creating || updating}>
            {isUpdate ? 'Update' : 'Create'}
          </Button>
        </div>
      </Form>
    </div>
  );
}
