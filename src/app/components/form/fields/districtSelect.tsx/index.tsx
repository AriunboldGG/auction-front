/* Choose specific vendor, not merchant of website */

import * as React from 'react';
import { Select, SelectProps } from 'antd';

import { useGetAddressDataByIdQuery } from '@/gql/query/address/addressDataById.generated';

type StateFieldType = {
  onSelectItem?: (id: string, name: string) => void;
  stateId: string;
} & SelectProps;

export function DistrictField({ value, onSelectItem, stateId, ...rest }: StateFieldType) {
  const { data } = useGetAddressDataByIdQuery({ variables: { id: stateId } });
  const country = data?.node?.__typename === 'State' ? data.node : null;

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
      {country?.districts?.map((x) => (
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
