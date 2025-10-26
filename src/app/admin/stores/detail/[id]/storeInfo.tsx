import React from 'react';
import { Tag } from 'antd';

import './storeDetail.css';

import Panel from '@/components/template/common/Panel';
import { GetStoreByIdQuery } from '@/gql/query/store/storeById.generated';

type MerchantStatsProps = {
  data: GetStoreByIdQuery['store'];
};

export default function MerchantInfo({ data }: MerchantStatsProps) {
  if (data?.__typename !== 'Store') return null;
  return (
    <Panel>
      <div className="flex flex-row gap-2">
        <div className="flex flex-grow flex-col gap-1">
          <div className="flex w-full flex-row justify-between">
            <h3 className="font-semibold text-black">{data.name}</h3>
          </div>
          <span className="text-body">{data.register}</span>
          <Tag color={`${data.isShow ? 'green' : 'red'}`} className="w-fit text-center">
            {data.isShow ? 'Active' : 'Inactive'}
          </Tag>
        </div>
      </div>
      <div className="mt-5 flex flex-col gap-3">
        <div className="merchant-info-item">
          <span>Contract number</span>
          <span>{data.contractNumber}</span>
        </div>
        <div className="merchant-info-item">
          <span>Bussiness ID</span>
          <span>{data.register}</span>
        </div>
        <div className="merchant-info-item">
          <span>Contract number</span>
          <span>{data.contractNumber}</span>
        </div>
        <div className="merchant-info-item">
          <span>Contract type</span>
          <span>{data.contractType}</span>
        </div>
        <div className="merchant-info-item">
          <span>Contract status</span>
          <span>{data.contractStatus}</span>
        </div>
        <div className="merchant-info-item">
          <span>Phone</span>
          <span>{data.phone}</span>
        </div>
        <div className="merchant-info-item">
          <span>Email</span>
          <span>{data.email}</span>
        </div>
        <div className="merchant-info-item">
          <span>Contract created at</span>
          <span>{data.contractCreateDate}</span>
        </div>
        <div className="merchant-info-item">
          <span>Contract expire at</span>
          <span>{data.contractEndDate}</span>
        </div>
        <div className="merchant-info-item">
          <span>Contract expire at</span>
          <span>{data.contractEndDate}</span>
        </div>
        <div className="merchant-info-item">
          <span>Address</span>
          <span>{data.address}</span>
        </div>
        <div className="merchant-info-item">
          <span>Time table</span>
          <span>{data.timetable}</span>
        </div>
        <div className="merchant-info-item">
          <span>Fee percent</span>
          <Tag color="green">{data.feePercent}</Tag>
        </div>
        <div className="merchant-info-item">
          <span>Only for premium users?</span>
          <Tag color={data.isOnlyPremium ? 'green' : 'red'}>{data.isOnlyPremium ? 'YES' : 'NO'}</Tag>
        </div>
        <div className="merchant-info-item">
          <span>Lock SPC</span>
          <Tag color={data.isLockSpc ? 'green' : 'red'}>{data.isLockSpc ? 'YES' : 'NO'}</Tag>
        </div>
        <div className="merchant-info-item">
          <span>Is show</span>
          <Tag color={data.isShow ? 'green' : 'red'}>{data.isShow ? 'YES' : 'NO'}</Tag>
        </div>
      </div>
    </Panel>
  );
}
