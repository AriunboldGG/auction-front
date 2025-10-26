import React from 'react';
import { t } from '@lingui/core/macro';
import { Descriptions, Form, InputNumber, Modal, notification } from 'antd';

import { useB2bUserCreditScoreCreateMutation } from '@/gql/mutation/user/b2b/createCreditScore.generated';
import { useGetCurrencyRatesQuery } from '@/gql/query/currencyRate/currencyRates.generated';
import { useGetB2bUserForCreditScoreQuery } from '@/gql/query/user/b2b/user.generated';
import { formatMoney } from '@/utils/helper';
import { required } from '@/utils/rules';

type Props = {
  id: string;
  close: () => void;
};
export default function CreditScoreModalForB2bUser({ id, close }: Props) {
  const [form] = Form.useForm();
  const { data: userData } = useGetB2bUserForCreditScoreQuery({ variables: { id } });
  const [create, { loading }] = useB2bUserCreditScoreCreateMutation();
  const { data: currencyData } = useGetCurrencyRatesQuery({
    variables: {
      first: 1,
      filter: { currency: { eq: 'SPC' } },
      sort: { field: 'updatedAt', direction: 'desc' },
    },
  });

  const user = userData?.user?.__typename === 'User' ? userData.user : null;

  const calcMaxLimit = () => {
    if (user?.spcWallet?.balance && currencyData?.currencies?.nodes[0]?.rate) {
      return user.spcWallet.balance * currencyData.currencies.nodes[0].rate * 10;
    } else {
      return 0;
    }
  };

  return (
    <Modal open okButtonProps={{ loading }} onCancel={close} onOk={() => form.submit()}>
      <Descriptions title={t`Credit scoring calculation`} bordered className="pt-4">
        <Descriptions.Item span={12} label={t`SPC wallet balance`}>
          {formatMoney(user?.spcWallet?.balance, 'SPC')}
        </Descriptions.Item>
        <Descriptions.Item span={12} label={t`SPC rate`}>
          {currencyData?.currencies?.nodes[0]?.rate}
          {currencyData?.currencies?.nodes[0]?.baseCurrency}
        </Descriptions.Item>
        <Descriptions.Item span={12} label={t`Max score`}>
          {formatMoney(calcMaxLimit())}
        </Descriptions.Item>
      </Descriptions>
      <Form
        className="mt-4"
        layout="vertical"
        form={form}
        onFinish={(variables) => {
          create({ variables: { input: variables } }).then(() => {
            notification.success({ message: 'Credit score created' });
            close();
          });
        }}
      >
        {/*argument_gid :target_user_id, required: true
        argument :amount, Float, required: true
        argument :description, String, required: true
        argument :type_code, Types::Enum::CreditScore::CreditScoreTransactionTypeCode, required: true*/}
        <Form.Item name="userId" initialValue={id} hidden></Form.Item>
        <Form.Item name="score" rules={[required]} label={t`Amount`}>
          <InputNumber
            style={{ width: '100%' }}
            formatter={(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
            parser={(value) => value?.replace(/(,*)/g, '') || ''}
          />
        </Form.Item>
      </Form>
    </Modal>
  );
}
