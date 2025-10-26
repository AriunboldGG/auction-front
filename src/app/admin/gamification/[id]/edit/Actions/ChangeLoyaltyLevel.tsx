import { t } from '@lingui/core/macro';
import { Form, Select } from 'antd';

import { useGetLoyaltyCategoriesQuery } from '@/gql/query/loyaltyCategory/loyaltyCategories.generated';
import { required } from '@/utils/rules';

import { ActionProps } from './ActionProps';

export function ChangeLoyaltyLevel({ field }: ActionProps) {
  const { data: loyaltyData, loading: loyaltyFetching } = useGetLoyaltyCategoriesQuery();
  return (
    <>
      <Form.Item name={[field.name, 'preferences', 'loyalty_category_id']} rules={[required]} label={t`Choose loyalty level`}>
        <Select loading={loyaltyFetching} placeholder={t`Select user loyalty`}>
          <Select.Option value="all">{t`All`}</Select.Option>
          {loyaltyData?.loyaltyCategories?.nodes.map((cat) => (
            <Select.Option key={cat.id} value={cat.id}>
              {cat.name}
            </Select.Option>
          ))}
        </Select>
      </Form.Item>
    </>
  );
}
