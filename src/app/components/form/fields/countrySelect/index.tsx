/* Choose specific vendor, not merchant of website */

import * as React from 'react';
import { Select, SelectProps } from 'antd';

import { useGetCountriesQuery } from '@/gql/query/address/countries.generated';
import { useDebounce } from '@/utils/helper/useDebounce';

type CountiriesFieldType = {
  onSelectItem?: (id: string) => void;
} & SelectProps;

export function CountriesField({ value, onSelectItem, ...rest }: CountiriesFieldType) {
  const [search, setSearch] = React.useState('');
  const debouncedSearch = useDebounce(search, 500);

  const { data, loading: fetching } = useGetCountriesQuery({
    variables: {
      filter: {
        name: {
          cont: debouncedSearch,
        },
      },
    },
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
      {data?.countries?.nodes?.map((x) => (
        <Select.Option value={x.id} label={x.name} key={x.id}>
          {onSelectItem ? (
            <div onClick={() => onSelectItem(x.id)}>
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
