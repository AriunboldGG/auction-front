'use client';

import { RefObject, useState } from 'react';
import { FaTableList } from 'react-icons/fa6'; // FaShop,
import { FiFilter } from 'react-icons/fi';
import { GoSearch } from 'react-icons/go';
import { RxCross2 } from 'react-icons/rx';
import { t } from '@lingui/core/macro';
import { Button, Collapse, DatePicker, Divider, InputNumber, Select, SelectProps, Tag } from 'antd';
import { LabeledValue } from 'antd/lib/select';
import { Dayjs } from 'dayjs';

import GraphGrid from '@/components/ag-grid/GraphGrid';
import { SettlementStatus } from '@/gql/graphql';
import { graphGridDateFormat } from '@/utils/helper';
import { formatNumberWithSeparator } from '@/utils/helper/formatNumber';

import { mapColorOfStatus, mapTranslationOfStatus, RenderStatusAsTagForGrid } from './enum_helper';

type TagRender = SelectProps['tagRender'];

type SettlementDateFilterType = {
  filterType: 'date';
  type: 'inRange' | 'greaterThan' | 'lessThan';
  dateFrom?: string;
  dateTo?: string;
};

type StatusFilterType = {
  type: 'set';
  values?: (string | number)[];
};

type SalesAmountFilterType = {
  filterType: 'number';
  type: 'inRange' | 'greaterThan' | 'lessThan';
  filter?: number;
  filterTo?: number;
};

type StoreFilterType = {
  type: 'set';
  values?: (string | number)[];
};

type FilterModelType = {
  settlementDate?: SettlementDateFilterType;
  status?: StatusFilterType;
  salesAmount?: SalesAmountFilterType;
  'store.id'?: StoreFilterType;
};

interface SettlementsGridFilterProps {
  gridRef: RefObject<GraphGrid>;
}

export default function SettlementsGridFilter({ gridRef }: SettlementsGridFilterProps) {
  const [selectedStatusOptions, setSelectedStatusOptions] = useState<LabeledValue[]>();
  const [statusValues, setStatusValues] = useState<(string | number)[]>(Object.values(SettlementStatus));

  const [salesAmountGreaterThan, setAmountGreaterThan] = useState<number | null>();
  const [salesAmountLessThan, setAmountLessThan] = useState<number | null>();

  const [settlementDateFrom, setSettlementDateFrom] = useState<Dayjs | undefined>();
  const [settlementDateTo, setSettlementDateTo] = useState<Dayjs | undefined>();

  const clearFilters = () => {
    setAmountGreaterThan(null);
    setAmountLessThan(null);
    setSettlementDateFrom(undefined);
    setSettlementDateTo(undefined);

    setSelectedStatusOptions([]);
    setStatusValues(Object.values(SettlementStatus));

    gridRef.current?.api.setFilterModel(null);
    gridRef.current?.api.refreshServerSide({ purge: true });
  };

  const searchByFilters = async () => {
    const statusFilter: FilterModelType = {
      status: {
        type: 'set',
        values: statusValues,
      },
    };

    const optionalFilters: FilterModelType = {};
    if (salesAmountGreaterThan) {
      const amountFilter: FilterModelType = {
        salesAmount: {
          filterType: 'number',
          type: 'greaterThan',
          filter: salesAmountGreaterThan!,
          filterTo: undefined,
        },
      };
      optionalFilters.salesAmount = amountFilter.salesAmount;
    }

    if (salesAmountLessThan) {
      const amountFilter: FilterModelType = {
        salesAmount: {
          filterType: 'number',
          type: 'lessThan',
          // ag-grid: filterTo only works when type is 'inRange'
          filter: salesAmountLessThan!,
          filterTo: undefined,
        },
      };
      optionalFilters.salesAmount = amountFilter.salesAmount;
    }

    if (salesAmountGreaterThan && salesAmountLessThan) {
      const salesAmountFilter: FilterModelType = {
        salesAmount: {
          filterType: 'number',
          type: 'inRange',
          filter: salesAmountGreaterThan!,
          filterTo: salesAmountLessThan!,
        },
      };
      optionalFilters.salesAmount = salesAmountFilter.salesAmount;
    }

    if (settlementDateFrom) {
      optionalFilters.settlementDate = {
        filterType: 'date',
        type: 'greaterThan',
        dateFrom: settlementDateFrom.format(graphGridDateFormat),
      };
    }

    if (settlementDateTo) {
      optionalFilters.settlementDate = {
        filterType: 'date',
        type: 'lessThan',
        dateFrom: settlementDateTo!.format(graphGridDateFormat),
      };
    }

    if (settlementDateFrom && settlementDateTo) {
      optionalFilters.settlementDate = {
        filterType: 'date',
        type: 'inRange',
        dateFrom: settlementDateFrom!.format(graphGridDateFormat),
        dateTo: settlementDateTo!.format(graphGridDateFormat),
      };
    }

    gridRef.current!.api.setFilterModel({ ...optionalFilters, ...statusFilter });
    gridRef.current!.api.onFilterChanged();
  };

  const statusChanged = (selected: LabeledValue[]) => {
    setSelectedStatusOptions(selected);

    const includesAllStatus = selected.length === 0;
    if (includesAllStatus) {
      setStatusValues(Object.values(SettlementStatus));
    } else {
      setStatusValues(selected.map((el: LabeledValue) => el.value) as (string | number)[]);
    }
  };

  let loanStatuses = Object.entries(SettlementStatus).map((status) => ({
    label: RenderStatusAsTagForGrid(status[1]),
    value: status[1],
  }));

  const tagRender: TagRender = (props) => {
    const { value, closable, onClose } = props;
    const onPreventMouseDown = (event: React.MouseEvent<HTMLSpanElement>) => {
      event.preventDefault();
      event.stopPropagation();
    };

    return (
      <Tag
        color={mapColorOfStatus(value)}
        onMouseDown={onPreventMouseDown}
        closable={closable}
        onClose={onClose}
        style={{ marginInlineEnd: 4 }}
      >
        {mapTranslationOfStatus(value)}
      </Tag>
    );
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
                      <p className="mb-1 text-xs font-bold text-black-2">{t`Settlement date | from`}</p>
                      <DatePicker
                        value={settlementDateFrom}
                        onChange={(date) => setSettlementDateFrom(date)}
                        placeholder={t`From`}
                        className="w-full"
                        size="small"
                        disabledDate={(current) => current && current >= settlementDateTo!}
                      />
                    </div>
                    <div className="w-full">
                      <p className="mb-1 text-xs font-bold text-black-2">{t`to date`}</p>
                      <DatePicker
                        value={settlementDateTo}
                        onChange={(date) => setSettlementDateTo(date)}
                        placeholder={t`To date`}
                        className="w-full"
                        size="small"
                        disabledDate={(current) => current && current <= settlementDateFrom!}
                      />
                    </div>
                  </div>

                  <div className="flex gap-1">
                    <div className="w-full">
                      <p className="mb-1 text-xs font-bold text-black-2">{t`Sales amount | greater than`}</p>
                      <InputNumber
                        controls={false}
                        value={salesAmountGreaterThan}
                        status={
                          salesAmountGreaterThan && salesAmountLessThan && salesAmountGreaterThan > salesAmountLessThan
                            ? 'error'
                            : ''
                        }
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
                        value={salesAmountLessThan}
                        status={
                          salesAmountGreaterThan && salesAmountLessThan && salesAmountLessThan < salesAmountGreaterThan
                            ? 'error'
                            : ''
                        }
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
                    <p className="mb-1 text-xs font-bold text-black-2">{t`Status`}</p>
                    <Select
                      size="small"
                      labelInValue
                      mode="multiple"
                      placeholder={t`Select a status`}
                      tagRender={tagRender}
                      className="w-full"
                      suffixIcon={<FaTableList />}
                      value={selectedStatusOptions}
                      onChange={statusChanged}
                      options={loanStatuses}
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
