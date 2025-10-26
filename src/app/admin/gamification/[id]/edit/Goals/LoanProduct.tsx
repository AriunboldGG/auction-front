import { t } from '@lingui/core/macro';
import { Form, Input, InputNumber, Select } from 'antd';

import { useGetLoanProductsQuery } from '@/gql/query/loanProducts/loanProducts.generated';
import { formatGidToInt } from '@/utils/helper';
import { required } from '@/utils/rules';

import { GoalProps } from './GoalProps';
import { GoalRepeat } from './index';

export function LoanProduct({ field }: GoalProps) {
  const { data, loading } = useGetLoanProductsQuery();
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
      <div className="columns-2">
        <Form.Item name={[field.name, 'preferences', 'match_policy']} rules={[required]} label={t`Match policy`}>
          <Select placeholder={t`Select match policy`}>
            <Select.Option value="amount">{t`Amount`}</Select.Option>
            <Select.Option value="quantity">{t`Quantity`}</Select.Option>
          </Select>
        </Form.Item>
        <Form.Item name={[field.name, 'preferences', 'value']} rules={[required]} label={t`Amount or Quantity`}>
          <InputNumber placeholder={t`Quantity or amount`} className="w-full" />
        </Form.Item>
      </div>
      <Form.Item name={[field.name, 'preferences', 'product_ids']} rules={[required]} label={t`Loan products`}>
        <Select placeholder={t`Select product`} loading={loading} mode="multiple">
          {data?.loanProducts.nodes.map((product) => (
            <Select.Option key={product.id} value={formatGidToInt(product.id)}>
              {product.name}
            </Select.Option>
          ))}
        </Select>
      </Form.Item>
    </>
  );
}
