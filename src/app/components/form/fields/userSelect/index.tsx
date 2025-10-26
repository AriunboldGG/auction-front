/* Choose specific vendor, not merchant of website */

import * as React from 'react';
import { Select, SelectProps } from 'antd';

import { useUserSearchQuery } from '@/gql/query/user/userSearch.generated';
import { useDebounce } from '@/utils/helper/useDebounce';

type UserFieldType = {
  // eslint-disable-next-line  @typescript-eslint/no-explicit-any
  onSelectItem?: (merchant: any) => void;
} & SelectProps;

export function UserField({ value, onSelectItem, ...rest }: UserFieldType) {
  const [search, setSearch] = React.useState('');
  const debouncedSearch = useDebounce(search, 500);

  const { data, loading: fetching } = useUserSearchQuery({
    variables: { email: debouncedSearch },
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
      {data?.users?.nodes?.map((x) => (
        <Select.Option value={x.id} label={x.username} key={x.id}>
          {onSelectItem ? (
            <div onClick={() => onSelectItem(x)}>
              <span>{x.username}</span>
            </div>
          ) : (
            <div>
              <span>{x.username}</span>
            </div>
          )}
        </Select.Option>
      ))}
    </Select>
  );
}
