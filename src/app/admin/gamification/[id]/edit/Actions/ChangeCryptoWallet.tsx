import { t } from '@lingui/core/macro';
import { Form, Input, InputNumber, Select } from 'antd';

import { required } from '@/utils/rules';

import { ActionProps } from './ActionProps';

export function ChangeCryptoWallet({ field }: ActionProps) {
  return (
    <>
      <Form.Item name={[field.name, 'preferences', 'max_works']} rules={[required]} label={t`Max work number`}>
        <Input placeholder={t`Unlimited or number`} />
      </Form.Item>
      <Form.Item name={[field.name, 'preferences', 'change_type']} rules={[required]} label={t`Change type`}>
        <Select placeholder={t`Changer type`}>
          <Select.Option value="fixed">{t`Fixed`}</Select.Option>
          <Select.Option value="percentage">{t`Percentage`}</Select.Option>
        </Select>
      </Form.Item>
      <Form.Item name={[field.name, 'preferences', 'amount']} rules={[required]} label={t`Amount`}>
        <InputNumber placeholder={t`Amount`} className="w-full" />
      </Form.Item>
      <Form.Item name={[field.name, 'preferences', 'type_code']} rules={[required]} label={t`Type`}>
        <Select placeholder={t`Select transaction type`}>
          <Select.Option value="debit">{t`Debit`}</Select.Option>
          <Select.Option value="credit">{t`Credit`}</Select.Option>
        </Select>
      </Form.Item>
      <Form.Item name={[field.name, 'preferences', 'description']} rules={[required]} label={t`Type`}>
        <Input.TextArea placeholder={t`Credit score rights`} rows={5} />
      </Form.Item>
    </>
  );
}
