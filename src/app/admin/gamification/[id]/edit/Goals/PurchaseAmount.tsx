import { t } from '@lingui/core/macro';
import { Form, Input, InputNumber, Select } from 'antd';

import { required } from '@/utils/rules';

import { GoalProps } from './GoalProps';
import { GoalRepeat } from './index';

export function PurchaseAmount({ field }: GoalProps) {
  return (
    <>
      <Form.Item name={[field.name, 'type']} noStyle>
        <Input type="hidden" />
      </Form.Item>
      <Form.Item name={[field.name, 'name']} rules={[required]} label={t`Name`}>
        <Input placeholder={t`Goal name`} />
      </Form.Item>
      <Form.Item name={[field.name, 'repeat']} rules={[required]} label={t`Repeat`}>
        <Select placeholder={t`Select repeat`}>
          {GoalRepeat().map((item, index) => (
            <Select.Option key={index} value={item.value}>
              {item.label}
            </Select.Option>
          ))}
        </Select>
      </Form.Item>
      <Form.Item name={[field.name, 'preferences', 'amount']} rules={[required]} label={t`Purchase amount`}>
        <InputNumber placeholder={t`Purchase amount`} min={1} className="w-full" />
      </Form.Item>
    </>
  );
}
