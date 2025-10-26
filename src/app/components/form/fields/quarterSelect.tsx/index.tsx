/* Choose specific vendor, not merchant of website */

import * as React from 'react';
import { Select, SelectProps } from 'antd';

import { useGetAddressDataByIdQuery } from '@/gql/query/address/addressDataById.generated';

type StateFieldType = {
  onSelectItem?: (id: string, name: string) => void;
  districtId: string;
} & SelectProps;

export function QuarterField({ value, onSelectItem, districtId, ...rest }: StateFieldType) {
  const { data } = useGetAddressDataByIdQuery({ variables: { id: districtId } });
  const country = data?.node?.__typename === 'District' ? data.node : null;

  return (
    <Select
      showSearch
      style={{ width: '100%' }}
      optionFilterProp="label"
      value={value}
      allowClear={true}
      filterOption={(input, option) => `${option?.label}`.toLowerCase().indexOf(input.toLowerCase()) >= 0}
      {...rest}
    >
      {country?.quarters?.map((x) => (
        <Select.Option value={x.id} label={x.name} key={x.id}>
          {onSelectItem ? (
            <div onClick={() => onSelectItem(x.id, x.name as string)}>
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
