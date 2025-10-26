/* Choose specific vendor, not merchant of website */

import { useState } from 'react';
import { Select, SelectProps } from 'antd';

import { useSearchBanksQuery } from '@/gql/query/bank/searchBanks.generated';
import { useDebounce } from '@/utils/helper/useDebounce';

type BankFieldType = {
  // eslint-disable-next-line  @typescript-eslint/no-explicit-any
  onSelectItem?: (bank: any) => void;
} & SelectProps;

export function BankSelectField({ value, onSelectItem, ...rest }: BankFieldType) {
  const [search, setSearch] = useState('');
  const debouncedSearch = useDebounce(search, 500);

  const { data, loading: fetching } = useSearchBanksQuery({
    variables: { name: debouncedSearch },
    fetchPolicy: 'network-only',
  });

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
      {data?.banks?.nodes?.map((x) => (
        <Select.Option value={x.id} label={x.name} key={x.id}>
          {onSelectItem ? (
            <div onClick={() => onSelectItem(x)}>
              <span>{x.name}</span>
            </div>
          ) : (
            <div>
              <span>{x.name}</span>
            </div>
          )}
        </Select.Option>
      ))}
    </Select>
  );
}
