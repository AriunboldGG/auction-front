import * as React from 'react';
import { useContext, useEffect, useState } from 'react';
import { Select, SelectProps } from 'antd';
import { has } from 'lodash';

import { useSearchStoresByMerchantIdQuery } from '@/gql/query/store/searchStores.generated';
import {
  formatGidToInt,
  HasPermissionByRoleName,
  HasRegionRole,
  IsAdmin,
  IsManagerOnMerchant,
  MerchantRoleType,
  StoreRoleType,
} from '@/utils/helper';
import { useDebounce } from '@/utils/helper/useDebounce';
import { UserContext } from '@/utils/providers';

import { RoleMatrixEnums } from '../../../../../permissions_enum';

type CategoryFieldType = {
  merchantId: string;
  // eslint-disable-next-line  @typescript-eslint/no-explicit-any
  onSelectItem?: (merchant: any) => void;
} & SelectProps;

export function StoreField({ value, merchantId, onSelectItem, ...rest }: CategoryFieldType) {
  const [search, setSearch] = React.useState('');
  const debouncedSearch = useDebounce(search, 500);
  const { user } = useContext(UserContext);
  const { data, loading: fetching } = useSearchStoresByMerchantIdQuery({ variables: { name: debouncedSearch, id: merchantId } });

  const merchant = data?.merchant?.__typename === 'Merchant' ? data?.merchant : null;

  // eslint-disable-next-line  @typescript-eslint/no-explicit-any
  const [selectData, setSelectData]: any[] = useState([]);

  useEffect(() => {
    if (user) {
      checkRoleMatrix();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user, data]);

  const checkRoleMatrix = () => {
    if (
      user &&
      !(
        IsAdmin(user) ||
        IsManagerOnMerchant(user, merchantId) ||
        HasRegionRole(user) ||
        HasPermissionByRoleName(user, [RoleMatrixEnums['Merchant::Store.update']])
      )
    ) {
      if (has(user?.roleMatrix, 'merchants') && merchant?.stores?.nodes) {
        const foundMerchant = user?.roleMatrix.merchants.find((m: MerchantRoleType) => m.id.toString() === merchantId.toString());
        if (foundMerchant && Array.isArray(foundMerchant?.stores)) {
          const tempData = foundMerchant?.stores?.filter((store: StoreRoleType) =>
            merchant?.stores.nodes.find((el) => formatGidToInt(el.id).toString() === store.id.toString()),
          );
          setSelectData(tempData);
        } else setSelectData(merchant?.stores.nodes);
      } else setSelectData(merchant?.stores.nodes);
    } else setSelectData(merchant?.stores.nodes);
  };

  return (
    <Select
      loading={fetching}
      showSearch
      style={{ width: '100%' }}
      optionFilterProp="label"
      onSearch={setSearch}
      value={value}
      placeholder="Select store"
      allowClear={true}
      filterOption={(input, option) => `${option?.label}`.toLowerCase().indexOf(input.toLowerCase()) >= 0}
      {...rest}
    >
      {/*eslint-disable-next-line  @typescript-eslint/no-explicit-any*/}
      {selectData?.map((x: any) => (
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
