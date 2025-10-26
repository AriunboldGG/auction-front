'use client';

import { RefObject, useState } from 'react';
import { FiFilter, FiPhone } from 'react-icons/fi';
import { GoSearch } from 'react-icons/go';
import { RxCross2 } from 'react-icons/rx';
import { t } from '@lingui/core/macro';
import { Button, Collapse, DatePicker, Divider, InputNumber } from 'antd';
import { Dayjs } from 'dayjs';

import GraphGrid from '@/components/ag-grid/GraphGrid';
import { formatNumberWithSeparator } from '@/utils/helper/formatNumber';

type CreatedAtFilterType = {
  filterType: 'date';
  type: 'inRange' | 'greaterThan' | 'lessThan';
  dateFrom: string;
  dateTo?: string;
};

type AmountFilterType = {
  filterType: 'number';
  type: 'inRange' | 'greaterThan' | 'lessThan';
  filter?: number;
  filterTo?: number;
};

type StoreFilterType = {
  type: 'set';
  values?: (string | number)[];
};

type PhoneFilterTYpe = {
  type: 'contains';
  filter: string;
  filterType: 'text';
};

type FilterModelType = {
  createdAt?: CreatedAtFilterType;
  amount?: AmountFilterType;
  'store.id'?: StoreFilterType;
  'user.phone'?: PhoneFilterTYpe;
};

interface DisputesGridFilterProps {
  gridRef: RefObject<GraphGrid>;
}

export default function LoanModificationGridFilter({ gridRef }: DisputesGridFilterProps) {
  const [amountGreaterThan, setAmountGreaterThan] = useState<number | null>();
  const [amountLessThan, setAmountLessThan] = useState<number | null>();
  const [userPhone, setUserPhone] = useState<number | null>();

  const [createdAtFrom, setCreatedAtFrom] = useState<Dayjs | undefined>();
  const [createdAtTo, setCreatedAtTo] = useState<Dayjs | undefined>();

  const clearFilters = () => {
    setAmountGreaterThan(null);
    setAmountLessThan(null);
    setCreatedAtFrom(undefined);
    setCreatedAtTo(undefined);

    setUserPhone(null);
    gridRef.current?.api.setFilterModel(null);
    gridRef.current?.api.refreshServerSide({ purge: true });
  };

  const searchByFilters = async () => {
    const optionalFilters: FilterModelType = {};

    if (amountGreaterThan) {
      const amountFilter: FilterModelType = {
        amount: {
          filterType: 'number',
          type: 'greaterThan',
          filter: amountGreaterThan!,
          filterTo: undefined,
        },
      };
      optionalFilters.amount = amountFilter.amount;
    }

    if (amountLessThan) {
      const amountFilter: FilterModelType = {
        amount: {
          filterType: 'number',
          type: 'lessThan',
          // ag-grid: filterTo only works when type is 'inRange'
          filter: amountLessThan!,
          filterTo: undefined,
        },
      };
      optionalFilters.amount = amountFilter.amount;
    }

    if (amountGreaterThan && amountLessThan) {
      const amountFilter: FilterModelType = {
        amount: {
          filterType: 'number',
          type: 'inRange',
          filter: amountGreaterThan!,
          filterTo: amountLessThan!,
        },
      };
      optionalFilters.amount = amountFilter.amount;
    }

    if (createdAtFrom) {
      const dateFrom = createdAtFrom.toISOString();
      const createdAtFilter: FilterModelType = {
        createdAt: {
          filterType: 'date',
          type: 'greaterThan',
          dateFrom: dateFrom,
        },
      };
      optionalFilters.createdAt = createdAtFilter.createdAt;
    }

    if (createdAtTo) {
      const dateTo = createdAtTo.toISOString();
      const createdAtFilter: FilterModelType = {
        createdAt: {
          filterType: 'date',
          type: 'lessThan',
          dateFrom: dateTo,
        },
      };
      optionalFilters.createdAt = createdAtFilter.createdAt;
    }

    if (createdAtFrom && createdAtTo) {
      const dateFrom = createdAtFrom.toISOString();
      const dateTo = createdAtTo.toISOString();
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

    if (userPhone) {
      const userPhoneFilter: FilterModelType = {
        'user.phone': {
          type: 'contains',
          filterType: 'text',
          filter: userPhone.toString(),
        },
      };
      optionalFilters['user.phone'] = userPhoneFilter['user.phone'];
    }

    gridRef.current!.api.setFilterModel({ ...optionalFilters });
    gridRef.current!.api.onFilterChanged();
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
                <div className="grid gap-3 lg:grid-cols-2">
                  <div className="flex gap-1">
                    <div className="w-full">
                      <p className="mb-1 text-xs font-bold text-black-2">
                        {t`Created at`} | {t`From`}
                      </p>
                      <DatePicker
                        value={createdAtFrom}
                        onChange={(date) => setCreatedAtFrom(date)}
                        placeholder={t`From`}
                        className="w-full"
                        size="small"
                        disabledDate={(current) => current && current >= createdAtTo!}
                      />
                    </div>
                    <div className="w-full">
                      <p className="mb-1 text-xs font-bold text-black-2">{t`To`}</p>
                      <DatePicker
                        value={createdAtTo}
                        onChange={(date) => setCreatedAtTo(date)}
                        placeholder={t`To`}
                        className="w-full"
                        size="small"
                        disabledDate={(current) => current && current <= createdAtFrom!}
                      />
                    </div>
                  </div>

                  <div className="flex gap-1">
                    <div className="w-full">
                      <p className="mb-1 text-xs font-bold text-black-2">
                        {t`Order amount`} | {t`Greater than`}
                      </p>
                      <InputNumber
                        controls={false}
                        value={amountGreaterThan}
                        status={amountGreaterThan && amountLessThan && amountGreaterThan > amountLessThan ? 'error' : ''}
                        onChange={(value) => setAmountGreaterThan(value)}
                        formatter={(value) => formatNumberWithSeparator(value, 3, ',')}
                        parser={(value) => parseFloat(value!.replace(/\$\s?|(,*)/g, '') || '0')}
                        placeholder={t`Greater than`}
                        className="w-full"
                        size="small"
                      />
                    </div>
                    <div className="w-full">
                      <p className="mb-1 text-xs font-bold text-black-2">{t`Less than`}</p>
                      <InputNumber
                        controls={false}
                        value={amountLessThan}
                        status={amountGreaterThan && amountLessThan && amountLessThan < amountGreaterThan ? 'error' : ''}
                        onChange={(value) => setAmountLessThan(value)}
                        placeholder={t`Less than`}
                        formatter={(value) => formatNumberWithSeparator(value, 3, ',')}
                        parser={(value) => parseFloat(value!.replace(/\$\s?|(,*)/g, '') || '0')}
                        className="w-full"
                        size="small"
                      />
                    </div>
                  </div>
                </div>

                <div className="mb-6 mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  <div>
                    <p className="mb-1 text-xs font-bold text-black-2">{t`Phone number`}</p>
                    <InputNumber
                      controls={false}
                      size="small"
                      value={userPhone}
                      onChange={(value) => setUserPhone(value)}
                      className="w-full"
                      suffix={<FiPhone />}
                      formatter={(value) => formatNumberWithSeparator(value, 4, ' ')}
                    />
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <Button
                    onClick={searchByFilters}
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
                    onClick={clearFilters}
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
}
