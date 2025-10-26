import * as React from 'react';
import { useState } from 'react';
import { t } from '@lingui/core/macro';
import { Form, Input, InputNumber, Select } from 'antd';

import { useSearchMerchantsQuery } from '@/gql/query/merchant/searchMerchants.generated';
import { formatGidToInt, useDebounce } from '@/utils/helper';
import { required } from '@/utils/rules';

import { GoalProps } from './GoalProps';
import { GoalRepeat } from './index';

export function Merchant({ field }: GoalProps) {
  const [search, setSearch] = useState('');
  const debouncedSearch = useDebounce(search, 500);
  const { data, loading: fetching } = useSearchMerchantsQuery({
    variables: { name: debouncedSearch },
    fetchPolicy: 'network-only',
  });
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
      <div className="columns-2">
        <Form.Item name={[field.name, 'preferences', 'merchant_policy']} rules={[required]} label={t`Merchant policy`}>
          <Select placeholder={t`Select policy`}>
            <Select.Option value="all">{t`All`}</Select.Option>
            <Select.Option value="specific">{t`Specific`}</Select.Option>
          </Select>
        </Form.Item>
        <Form.Item name={[field.name, 'preferences', 'merchant_ids']} label={t`Merchants`}>
          <Select
            placeholder={t`Select merchant`}
            loading={fetching}
            mode="multiple"
            onSearch={setSearch}
            allowClear={true}
            filterOption={(input, option) => `${option?.label}`.toLowerCase().indexOf(input.toLowerCase()) >= 0}
          >
            {data?.merchants.nodes.map((merchant) => (
              <Select.Option key={merchant.id} value={formatGidToInt(merchant.id)}>
                {merchant.name}
              </Select.Option>
            ))}
          </Select>
        </Form.Item>
      </div>
    </>
  );
}
