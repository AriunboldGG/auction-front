import React, { useContext } from 'react';
import { Select, Space } from 'antd';

import { MerchantContext } from '@/utils/providers/MerchantProvider';

export default function MerchantSelector() {
  const { merchant, merchants, changeCurrentMerchant, changeCurrentStore, store, searchMerchant, onClearSearch } =
    useContext(MerchantContext);

  return (
    <>
      <Space direction="vertical" style={{ width: '100%' }}>
        <Select
          showSearch
          placeholder="Select a merchant"
          optionFilterProp="children"
          className="w-full"
          size="large"
          value={merchant.id}
          onSearch={() => searchMerchant}
          allowClear
          onClear={() => onClearSearch}
        >
          {merchants!.map((item, index) => (
            <Select.Option value={item!.id} key={index}>
              <div className="rounded" onClick={() => changeCurrentMerchant(item)}>
                <span className="flex items-center justify-start">{item!.name}</span>
              </div>
            </Select.Option>
          ))}
        </Select>
        <Select
          showSearch
          placeholder="Select a store"
          optionFilterProp="children"
          className="hidden w-full"
          popupMatchSelectWidth={true}
          size="large"
          value={store.id}
        >
          {merchant.stores!.map((item, index) => (
            <Select.Option value={item!.id} key={index}>
              <div onClick={() => changeCurrentStore(item)} className="rounded">
                <span className="overflow-hidden">{item!.name}</span>
              </div>
            </Select.Option>
          ))}
        </Select>
      </Space>
    </>
  );
}
