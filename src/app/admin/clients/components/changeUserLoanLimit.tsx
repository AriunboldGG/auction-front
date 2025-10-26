import React, { useContext, useEffect, useState } from 'react';
import { ICellRendererParams } from '@ag-grid-community/core';
import { MinusCircleOutlined, PlusOutlined } from '@ant-design/icons';
import { t } from '@lingui/core/macro';
import { Divider, Form, Input, InputNumber, message, Modal, Select, Tag } from 'antd';

import Panel from '@/components/template/common/Panel';
// import { CreditScoreTransactionTypeCode } from '@/gql/graphql';
// import { Status , CreditScoreTransactionTypeCode} from '@/gql/graphql';
import { CreditScoreTransactionTypeCode } from '@/gql/graphql';
import { useCreditScoreTransactionCreateFromBackofficeMutation } from '@/gql/mutation/user/updateUserLoanLimit.generated';
import { formatMoney } from '@/utils/helper';
import { UserContext } from '@/utils/providers';

type Props = {
  close: () => void;
  data: ICellRendererParams['data'];
  visible: boolean;
};

export default function ChangeUserLoanLimit({ data, visible, close }: Props) {
  const [update] = useCreditScoreTransactionCreateFromBackofficeMutation({ context: { upload: true } });
  const [formInstance] = Form.useForm();
  const { user } = useContext(UserContext);
  const maxLimit = parseFloat(data?.loyaltyCategory.preferences.credit_score_limit || '0');
  const currentLimit = parseFloat(data?.currentLimit || '0');
  // const availableLimit = parseFloat(String(maxLimit - currentLimit));

  // @ts-ignore
  const [codeType, setCodeType] = useState('');
  const [maxLimit1, setMaxLimit] = useState(0);
  const [availableLimit, setAvailableLimit] = useState(0);

  // TODO: WTF is this?
  // const creditScoreLimit = user?.creditScores[0]?.creditScoreProduct?.minLimit || 0;

  const handleTypeCodeChange = (value: string) => {
    if (value === CreditScoreTransactionTypeCode.Debit) {
      // nemegduuleh
      // @ts-ignore
      setCodeType(value);
      setMaxLimit(maxLimit);
      setAvailableLimit(maxLimit - currentLimit);
    } else if (value === CreditScoreTransactionTypeCode.Credit) {
      // hasagduulah
      // @ts-ignore
      setCodeType(value);
      // setMaxLimit(creditScoreLimit);
      // setAvailableLimit(currentLimit - creditScoreLimit);
    }
  };

  const targetUserId = data?.id;

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const onFinish = (values: any) => {
    if (!user?.id || !targetUserId) {
      // Show an error message or return early
      message.error('User ID or Target User ID is undefined');
      return;
    }

    // @ts-ignore
    update({
      variables: {
        targetUserId: targetUserId,
        amount: parseFloat(values.changeLimit),
        typeCode: values.typeCode,
        description: values.description,
      },
    }).then(() => {
      message.success('User status updated successfully');
      close();
    });
  };
  useEffect(() => {
    if (data && visible) {
      formInstance.resetFields();
      formInstance.setFieldsValue(data);
    }
  }, [data, visible, formInstance]);

  // @ts-ignore
  // @ts-ignore
  return (
    <Modal onCancel={close} title={t`Change current limit`} open={visible} onOk={() => formInstance.submit()}>
      <Panel hasHeader>
        {data && (
          <Form key={data.id} onFinish={onFinish} initialValues={data} form={formInstance}>
            <Form.Item label={t`First name`} name="firstName">
              <h3 className="font-bold text-black-2">{data.firstName}</h3>
            </Form.Item>
            <Form.Item label={t`Last name`} name="lastName">
              <h3 className="font-bold text-black-2">{data.lastName}</h3>
            </Form.Item>
            <Form.Item label="Current limit" name="currentLimit">
              <InputNumber
                className="font-bold text-black-2"
                disabled={true}
                // prefix={data?.region.name == 'Indonesia' ? 'Rp' : '₮'}
                style={{ width: '100%' }}
                formatter={(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
                parser={(value) => value!.replace(/\$\s?|(,*)/g, '')}
              />
            </Form.Item>

            <Divider />

            <Tag color={codeType === 'CREDIT' ? 'red' : 'green'}>
              {codeType === 'CREDIT' ? 'Max limit decreased to: ' : 'Max limit increased to: '}
              {formatMoney(maxLimit1, '', 0, false)}
            </Tag>
            <Divider />
            <Form.Item className="flex-1" label="Type Code" name="typeCode" rules={[{ required: true, message: 'Required' }]}>
              <Select placeholder="Choose type" onChange={handleTypeCodeChange} allowClear style={{ textTransform: 'uppercase' }}>
                <Select.Option value={CreditScoreTransactionTypeCode.Debit}>
                  <Tag icon={<PlusOutlined />} color="green">{t`Debit`}</Tag>
                </Select.Option>{' '}
                <Select.Option value={CreditScoreTransactionTypeCode.Credit}>
                  <Tag icon={<MinusCircleOutlined />} color="red">{t`Credit`}</Tag>
                </Select.Option>
              </Select>
            </Form.Item>
            <Form.Item
              rules={[
                {
                  required: true,
                  type: 'number',
                  max: availableLimit,
                  message: `Max limit is ${formatMoney(availableLimit, '', 0, false)}`,
                },
              ]}
              label={t`Amount`}
              name="changeLimit"
              style={{ padding: 5 }}
            >
              <InputNumber
                size="large"
                // addonAfter={data?.region.name == 'Indonesia' ? 'Rp' : '₮'}
                style={{ width: '100%' }}
                value={availableLimit}
                // defaultValue={availableLimit}
                formatter={(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
                parser={(value) => parseFloat(value!.replace(/\$\s?|(,*)/g, '') || '0')}
                placeholder={formatMoney(availableLimit, '', 0, false)}
              />
            </Form.Item>
            <Form.Item rules={[{ required: true, message: 'Required' }]} label={t`Note`} name="description">
              <Input.TextArea rows={6} placeholder="Note" />
            </Form.Item>
          </Form>
        )}
      </Panel>
    </Modal>
  );
}
