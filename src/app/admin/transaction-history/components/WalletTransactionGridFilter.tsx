'use client';

import React, { useState } from 'react';
import { FiFilter } from 'react-icons/fi';
import { GoSearch } from 'react-icons/go';
import { RxCross2 } from 'react-icons/rx';
import { t } from '@lingui/core/macro';
import { Button, Collapse, DatePicker, Divider } from 'antd';
import { Dayjs } from 'dayjs';

import GraphGrid from '@/components/ag-grid/GraphGrid';

interface WalletTransactionGridFilterProps {
  gridRef: React.MutableRefObject<GraphGrid | null>;
}

type CreatedAtFilterType = {
  filterType: 'date';
  type: 'inRange' | 'greaterThan' | 'lessThan';
  dateFrom?: string;
  dateTo?: string;
};

type FilterModelType = {
  createdAt?: CreatedAtFilterType;
};

const WalletTransactionGridFilter = ({ gridRef }: WalletTransactionGridFilterProps) => {
  const [transactionDateFrom, setTransactionDateFrom] = useState<Dayjs | undefined>();
  const [transactionDateTo, setTransactionDateTo] = useState<Dayjs | undefined>();

  const handleFilter = () => {
    const optionalFilters: FilterModelType = {};

    if (transactionDateFrom) {
      const dateFrom = transactionDateFrom.toISOString();
      const createdAtFilter: FilterModelType = {
        createdAt: {
          filterType: 'date',
          type: 'greaterThan',
          dateFrom: dateFrom,
        },
      };
      optionalFilters.createdAt = createdAtFilter.createdAt;
    }

    if (transactionDateTo) {
      const dateTo = transactionDateTo.toISOString();
      const createdAtFilter: FilterModelType = {
        createdAt: {
          filterType: 'date',
          type: 'lessThan',
          dateFrom: dateTo,
        },
      };
      optionalFilters.createdAt = createdAtFilter.createdAt;
    }

    if (transactionDateFrom && transactionDateTo) {
      const dateFrom = transactionDateFrom.toISOString();
      const dateTo = transactionDateTo.toISOString();
      const createdAtFilter: FilterModelType = {
        createdAt: {
          filterType: 'date',
          type: 'inRange',
          dateFrom: dateFrom,
          dateTo: dateTo,
        },
      };
      optionalFilters.createdAt = createdAtFilter.createdAt;
    }
  };

  const handleClear = () => {
    setTransactionDateFrom(undefined);
    setTransactionDateTo(undefined);

    gridRef.current?.api.setFilterModel(null);
    gridRef.current?.api.refreshServerSide({ purge: true });
  };

  return (
    <div className="w-full rounded-lg bg-white p-4 shadow">
      <Collapse
        ghost
        items={[
          {
            label: (
              <>
                <div className="mb-2.5 flex items-center gap-1 text-xs font-bold text-black-2">
                  <FiFilter size={16} />
                  {t`Filters`}
                </div>
                <Divider className="mb-0 mt-0" />
              </>
            ),
            children: (
              <>
                <div className="grid grid-rows-2 gap-3 lg:grid-cols-2 lg:grid-rows-1">
                  <div className="w-full">
                    <p className="mb-1 text-xs font-bold text-black-2">{t`Date | from`}</p>
                    <DatePicker
                      value={transactionDateFrom}
                      onChange={(date) => setTransactionDateFrom(date)}
                      placeholder={t`From`}
                      className="w-full"
                      size="middle"
                      disabledDate={(current) => current && current >= transactionDateTo!}
                    />
                  </div>
                  <div className="w-full">
                    <p className="mb-1 text-xs font-bold text-black-2">{t`to date`}</p>
                    <DatePicker
                      value={transactionDateTo}
                      onChange={(date) => setTransactionDateTo(date)}
                      placeholder={t`To date`}
                      className="w-full"
                      size="middle"
                      disabledDate={(current) => current && current <= transactionDateFrom!}
                    />
                  </div>
                </div>

                <div className="mt-5 flex items-center gap-2">
                  <Button
                    onClick={handleFilter}
                    size="middle"
                    type="primary"
                    className="flex items-center px-2.5 text-xs font-bold"
                  >
                    <span className="mr-1">
                      <GoSearch size={16} />
                    </span>
                    {t`Filter`}
                  </Button>

                  <Button
                    onClick={handleClear}
                    size="middle"
                    className="flex items-center border-primary bg-white px-2.5 text-xs font-bold text-primary"
                  >
                    <span className="mr-1">
                      <RxCross2 size={16} />
                    </span>
                    {t`Clear filters`}
                  </Button>
                </div>
              </>
            ),
          },
        ]}
      />
    </div>
  );
};

export default WalletTransactionGridFilter;
