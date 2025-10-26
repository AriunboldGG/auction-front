import React, { useState } from 'react';
import { Select, SelectProps } from 'antd';

import { Invoice } from '@/gql/graphql';
import { useGetInvoicesQuery } from '@/gql/query/loan/invoice/invoices.generated';
import { useDebounce } from '@/utils/helper/useDebounce';

type Props = {
  onSelectItem: (id: string) => void;
} & SelectProps;

function SelectInvoice({ value, onSelectItem, ...rest }: Props) {
  const [search, setSearch] = useState('');

  const debouncedSearch = useDebounce(search, 500);

  const { data, loading: fetching } = useGetInvoicesQuery({
    variables: { filter: { number: { eq: debouncedSearch } } },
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
      options={(data?.invoices?.nodes || []).map((d: Invoice) => ({
        value: d.id,
        label: d.number,
      }))}
    />
  );
}

export { SelectInvoice };
