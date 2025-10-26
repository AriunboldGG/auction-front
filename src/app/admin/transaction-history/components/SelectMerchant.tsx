import React, { useState } from 'react';
import { Select, SelectProps } from 'antd';

import { Merchant } from '@/gql/graphql';
import { useSearchMerchantsQuery } from '@/gql/query/merchant/searchMerchants.generated';
import { useDebounce } from '@/utils/helper/useDebounce';

type MerchantFieldType = {
  onSelectItem: (merchantId: string) => void;
} & SelectProps;

function SelectMerchant({ value, onSelectItem, ...rest }: MerchantFieldType) {
  const [search, setSearch] = useState('');

  const debouncedSearch = useDebounce(search, 500);

  const { data, loading: fetching } = useSearchMerchantsQuery({
    variables: { name: debouncedSearch },
    fetchPolicy: 'cache-first',
  });

  return (
    <Select
      className="w-full"
      loading={fetching}
      showSearch
      optionFilterProp="label"
      onSearch={setSearch}
      value={value}
      allowClear={true}
      onSelect={(selectedValue: string) => {
        onSelectItem(selectedValue);
      }}
      filterOption={(input, option) => `${option?.label}`.toLowerCase().indexOf(input.toLowerCase()) >= 0}
      {...rest}
      // @ts-ignore
      options={(data?.merchants?.nodes || []).map((d: Merchant) => ({
        value: d.id,
        label: d.name,
      }))}
    />
  );
}

export { SelectMerchant };
