/* Choose specific vendor, not merchant of website */

import * as React from 'react';
import { Select, SelectProps } from 'antd';

import { useTagsQuery } from '@/gql/query/merchant/tag/tags.generated';
import { formatGidToInt } from '@/utils/helper';
import { useDebounce } from '@/utils/helper/useDebounce';

type CategoryFieldType = {
  // eslint-disable-next-line  @typescript-eslint/no-explicit-any
  onSelectItem?: (merchant: any) => void;
} & SelectProps;

export function TagField({ value, onSelectItem, ...rest }: CategoryFieldType) {
  const [search, setSearch] = React.useState('');
  const debouncedSearch = useDebounce(search, 500);

  const { data, loading: fetching } = useTagsQuery({
    variables: {
      filter: {
        name: { cont: debouncedSearch },
        status: { eq: true },
      },
      first: 10,
      offset: 0,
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
      mode="multiple"
      filterOption={(input, option) => `${option?.label}`.toLowerCase().indexOf(input.toLowerCase()) >= 0}
      {...rest}
    >
      {data?.tags?.nodes?.map((x) => (
        <Select.Option value={formatGidToInt(x.id)} label={x.name} key={x.id}>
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
