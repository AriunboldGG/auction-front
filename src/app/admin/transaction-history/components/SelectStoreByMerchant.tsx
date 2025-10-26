import { useState } from 'react';
import { Select, SelectProps } from 'antd';

import { Store } from '@/gql/graphql';
import { useSearchStoresByMerchantIdQuery } from '@/gql/query/store/searchStores.generated';
import { useDebounce } from '@/utils/helper/useDebounce';

type CategoryFieldType = {
  merchantId: string;
  onSelectItem: (store: string) => void;
} & SelectProps;

function SelectStoreByMerchant({ value, merchantId, onSelectItem, ...rest }: CategoryFieldType) {
  const [search, setSearch] = useState('');
  const debouncedSearch = useDebounce(search, 500);
  const { data, loading: fetching } = useSearchStoresByMerchantIdQuery({ variables: { name: debouncedSearch, id: merchantId } });

  const merchant = data?.merchant?.__typename === 'Merchant' ? data?.merchant : null;

  return (
    <Select
      className="w-full"
      allowClear
      showSearch
      loading={fetching}
      onSearch={setSearch}
      optionFilterProp="label"
      value={value}
      filterOption={(input, option) => `${option?.label}`.toLowerCase().indexOf(input.toLowerCase()) >= 0}
      {...rest}
      onChange={(selectedValue: string) => {
        onSelectItem(selectedValue);
      }}
      // @ts-ignore
      options={(merchant?.stores.nodes || []).map((d: Store) => ({
        value: d.id,
        label: d.name,
      }))}
    />
  );
}

export { SelectStoreByMerchant };
