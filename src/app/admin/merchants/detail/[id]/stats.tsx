import React from 'react';
import { FaRegHandshake, FaRegMoneyBill1 } from 'react-icons/fa6';
import { IoAnalytics, IoStorefrontOutline, IoTrendingUp } from 'react-icons/io5';
import { t } from '@lingui/core/macro';

import Panel from '@/components/template/common/Panel';
import { GetMerchantDetailWithStoreUsersQuery } from '@/gql/query/merchant/merchantDetail.generated';

type MerchantStatsProps = {
  data: GetMerchantDetailWithStoreUsersQuery['merchant'];
};

export default function MerchantStats({ data }: MerchantStatsProps) {
  if (data?.__typename !== 'Merchant') return null;

  return (
    <div className="flex flex-row flex-wrap gap-5">
      <div className="flex-grow xl:flex-1">
        <Panel>
          <div className="flex flex-col items-center justify-center">
            <IoAnalytics className="h-8 w-8" />
            <h3 className="text-lg text-black">900,000,000 RP</h3>
            <span className="text-sm">{t`Total sales`}</span>
          </div>
        </Panel>
      </div>
      <div className="flex-grow xl:flex-1">
        <Panel>
          <div className="flex flex-col items-center justify-center">
            <IoTrendingUp className="h-8 w-8" />
            <h3 className="text-lg text-black">12,000 TR</h3>
            <span className="text-sm">{t`Total transaction`}</span>
          </div>
        </Panel>
      </div>
      <div className="flex-grow xl:flex-1">
        <Panel>
          <div className="flex flex-col items-center justify-center">
            <FaRegHandshake className="h-8 w-8" />
            <h3 className="text-lg text-black">{data?.feePercent}%</h3>
            <span className="text-sm">{t`Fee percent`}</span>
          </div>
        </Panel>
      </div>
      <div className="flex-grow xl:flex-1">
        <Panel>
          <div className="flex flex-col items-center justify-center">
            <FaRegMoneyBill1 className="h-8 w-8" />
            <h3 className="text-lg text-black">21st</h3>
            <span className="text-sm">{t`Settlement day`}</span>
          </div>
        </Panel>
      </div>
      <div className="flex-grow xl:flex-1">
        <Panel>
          <div className="flex flex-col items-center justify-center">
            <IoStorefrontOutline className="h-8 w-8" />
            <h3 className="text-lg text-black">{data?.stores.nodes.length}</h3>
            <span className="text-sm">{t`Total branches`}</span>
          </div>
        </Panel>
      </div>
    </div>
  );
}
