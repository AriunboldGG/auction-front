import React, { useState } from 'react';
import { t } from '@lingui/core/macro';
import { Button, Form, FormInstance, Input, notification, Select } from 'antd';

import { useBankAccountCreateMutation } from '@/gql/mutation/bankAccount/bankAccountCreate.generated';
import { useCheckBankAccountMutation } from '@/gql/query/bank/cgw/checkAccount.generated';
import { GetBanksQuery, useGetBanksQuery } from '@/gql/query/bank/getBanks.generated';
import { required } from '@/utils/rules';

interface CreateBankAccountProps {
  form: FormInstance;
  userId?: string;
  fullName?: string;
}

export default function CreateBankAccount({ form, userId, fullName }: CreateBankAccountProps) {
  const [check, { loading: checking }] = useCheckBankAccountMutation();
  const [bank, setBank] = useState<GetBanksQuery['banks']['nodes'][0]>();
  const { data: banksData, loading: bankLoading } = useGetBanksQuery();

  const [createBankAccountForUser, { loading: accountCreationLoading }] = useBankAccountCreateMutation();

  async function createAccount() {
    if (!bank) {
      return notification.open({ type: 'error', message: t`Error`, description: t`Please select a bank` });
    }

    if (!userId) {
      return notification.open({ type: 'error', message: t`Error`, description: t`User ID not found` });
    }

    const checkResponse = await check({
      variables: {
        input: {
          bankCode: bank?.code,
          accountNumber: form.getFieldValue('number'),
          ownerType: 'User',
        },
      },
    });
    form.setFieldValue('name', checkResponse?.data?.checkAccountName);

    if (!isNameMatched()) {
      return notification.open({ type: 'error', message: t`Error`, description: t`Name does not match` });
    }

    try {
      const bankAccountResponse = await createBankAccountForUser({
        variables: {
          input: {
            bankId: form.getFieldValue('bankId'),
            ownerId: userId,
            name: form.getFieldValue('name'),
            number: form.getFieldValue('number'),
          },
        },
      });

      if (bankAccountResponse?.data?.bankAccountCreate?.id) {
        notification.open({
          type: 'success',
          message: t`Bank account created`,
          description: t`User bank account has been created successfully`,
        });
        close();
      }
    } catch (e: any) {
      notification.open({ type: 'error', message: t`Error`, description: e.message });
    }
  }

  function isNameMatched() {
    const name = form.getFieldValue('name');
    if (!name || !fullName) {
      return false;
    }

    const inputNames = name.split(' ');
    const fullNames = fullName.split(' ');
    if (inputNames.length !== fullNames.length) {
      return false;
    }

    if (inputNames[0].toLowerCase() === fullNames[0].toLowerCase()) {
      return (
        inputNames[0].toLowerCase() === fullNames[0].toLowerCase() && inputNames[1].toLowerCase() === fullNames[1].toLowerCase()
      );
    } else {
      return (
        inputNames[0].toLowerCase() === fullNames[1].toLowerCase() && inputNames[1].toLowerCase() === fullNames[0].toLowerCase()
      );
    }
  }

  return (
    <>
      <p className="mb-4">
        {t`Transfer to:`} {fullName}
      </p>
      <p className="mb-4 font-medium text-danger">Шилжүүлэх дансны нэр харилцагчийн нэр хоёр таарч байх ёстойг анхаарна уу!!!</p>

      <Form form={form} layout="vertical">
        <Form.Item name="bankId" label={t`Bank`} rules={[required]}>
          <Select placeholder={t`Select bank`} loading={bankLoading}>
            {banksData?.banks.nodes.map((b) => (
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
                        ownerType: 'User',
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
        <Form.Item name="name" label={t`Account name`} rules={[required]}>
          <Input placeholder={t`Account name`} className="mb-5" />
        </Form.Item>

        <Form.Item wrapperCol={{ offset: 8, span: 16 }}>
          <Button
            type="primary"
            htmlType="submit"
            className={`${isNameMatched() ? '' : 'hidden'}`}
            onClick={createAccount}
            loading={accountCreationLoading}
          >
            {t`Create bank account`}
          </Button>
        </Form.Item>
      </Form>
    </>
  );
}
