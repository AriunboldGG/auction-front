/* Choose specific vendor, not merchant of website */

import * as React from 'react';
import { useEffect } from 'react';
import { Select, SelectProps } from 'antd';

import { useGetMerchantByIdQuery } from '@/gql/query/merchant/merchantById.generated';
import { useSearchMerchantsQuery } from '@/gql/query/merchant/searchMerchants.generated';
import { useDebounce } from '@/utils/helper/useDebounce';

type MerchantFieldType = {
  // eslint-disable-next-line  @typescript-eslint/no-explicit-any
  onSelectItem?: (merchant: any) => void;
} & SelectProps;

export function MerchantField({ value, onSelectItem, ...rest }: MerchantFieldType) {
  const [search, setSearch] = React.useState('');
  const debouncedSearch = useDebounce(search, 500);
  // console.log('value', value);
  const { data, loading: fetching } = useSearchMerchantsQuery({
    variables: { name: debouncedSearch },
    fetchPolicy: 'network-only',
  });
  const { data: selectedMerchant, loading: selectedMerchantLoading } = useGetMerchantByIdQuery({
    variables: { id: value },
    skip: !value,
  });

  useEffect(() => {
    if (value && data && selectedMerchant) {
      // if selected merchant is not in data.merchants.nodes, push it to data.merchants.nodes
      if (!data.merchants.nodes.find((x) => x.id === selectedMerchant?.merchant?.id)) {
        data.merchants.nodes.push(selectedMerchant?.merchant as any);
      }
    }
  }, [value, data, selectedMerchant, selectedMerchantLoading]);

  return (
    <Select
      loading={fetching}
      showSearch
      style={{ width: '100%' }}
      optionFilterProp="label"
      onSearch={setSearch}
      value={value}
      allowClear={true}
      filterOption={(input, option) => `${option?.label}`.toLowerCase().indexOf(input.toLowerCase()) >= 0}
      {...rest}
    >
      {data?.merchants?.nodes?.map((x) => (
        <Select.Option value={x.id} label={x.name} key={x.id}>
          {onSelectItem ? (
            <div onClick={() => onSelectItem(x)}>
              <span>
                {x.name}-{x.contractNumber}
              </span>
            </div>
          ) : (
            <div>
              <span>
                {x.name}-{x.contractNumber}
              </span>
            </div>
          )}
        </Select.Option>
      ))}
    </Select>
  );
}
