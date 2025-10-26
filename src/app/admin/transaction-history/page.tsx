'use client';

import React, { useEffect, useRef, useState } from 'react';
import { MdOutlineStackedLineChart } from 'react-icons/md';
import { t } from '@lingui/core/macro';

import { SelectMerchant } from '@/app/[locale]/backoffice/transaction-history/components/SelectMerchant';
import { SelectStoreByMerchant } from '@/app/[locale]/backoffice/transaction-history/components/SelectStoreByMerchant';
import WalletTransactionGrid from '@/app/[locale]/backoffice/transaction-history/components/WalletTransactionGrid';
import WalletTransactionGridFilter from '@/app/[locale]/backoffice/transaction-history/components/WalletTransactionGridFilter';
import GraphGrid from '@/components/ag-grid/GraphGrid';
import { useGetStoreWalletByStoreIdLazyQuery } from '@/gql/query/wallet/getStoreWalletByStoretId.generated';

export default function TransactionHistory() {
  const gridRef = useRef<GraphGrid>(null);
  const [merchantId, setMerchantId] = useState<string>();
  const [storeId, setStoreId] = useState<string>();

  const [getStoreWallet, { data: storeWallet }] = useGetStoreWalletByStoreIdLazyQuery();

  useEffect(() => {
    if (storeId) {
      getStoreWallet({
        variables: {
          storeId: storeId,
        },
      });
    }
  }, [merchantId, storeId]);

  const storeFiatWallet = storeWallet?.store?.__typename === 'Store' ? storeWallet?.store?.fiatWallet : null;

  return (
    <>
      <div className="mb-7.5 mt-1.5 flex items-center justify-between">
        <div className="flex items-center">
          <MdOutlineStackedLineChart size={28} className="mr-5 h-8 w-8 rounded-md bg-primary p-1 text-white" />
          <h3 className="text-lg font-bold text-black">{t`Transfer history`}</h3>
        </div>
      </div>
      <WalletTransactionGridFilter gridRef={gridRef} />
      <div className="my-3">
        <h3 className="mb-2">{t`Select merchant`}</h3>
        <SelectMerchant
          placeholder={t`Select merchant`}
          onSelectItem={(selectedMerchantId) => {
            setMerchantId(selectedMerchantId);
          }}
        />

        <br />
        <br />

        <h3 className="mb-2">{t`Select merchant store`}</h3>
        {merchantId && (
          <SelectStoreByMerchant
            placeholder={t`Select merchant store`}
            merchantId={merchantId}
            onSelectItem={(selectedStore) => {
              setStoreId(selectedStore);
            }}
          />
        )}
      </div>

      {storeFiatWallet?.id && <WalletTransactionGrid gridRef={gridRef} walletId={storeFiatWallet?.id} />}
    </>
  );
}
