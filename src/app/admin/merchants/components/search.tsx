'use client';
import React, { useEffect } from 'react';
import { t } from '@lingui/core/macro';
import { Col, Input, Row } from 'antd';
import { hasIn } from 'lodash';
import moment from 'moment';

import GraphGrid from '@/components/ag-grid/GraphGrid';
import DateRangePicker from '@/components/form/fields/DateRangePicker';
import { useDebounce } from '@/utils/hooks';
type SearchProps = {
  gridRef: React.RefObject<GraphGrid>;
};
// const { RangePicker } = DatePicker;
export default function Search({ gridRef }: SearchProps) {
  const [contractNumber, setContractNumber] = React.useState<string>('');
  const debouncedSearch = useDebounce(contractNumber, 700);
  // const handleCreatedAt = (start: string, end: string) => {
  //   gridRef.current?.api.setFilterModel({
  //     createdAt: {
  //       type: 'inRange',
  //       dateFrom: start,
  //       dateTo: end,
  //     },
  //   });
  //   gridRef.current?.api.refreshServerSide({ purge: true });
  // };

  useEffect(() => {
    if (gridRef && gridRef.current && hasIn(gridRef.current.api, 'setFilterModel')) {
      gridRef.current.api?.setFilterModel({
        contractNumber: {
          type: 'contains',
          filter: debouncedSearch,
        },
      });
      gridRef.current?.api.refreshServerSide({ purge: true });
    }
  }, [debouncedSearch, gridRef]);
  return (
    <Row className="p-4">
      <Col xs={12} sm={8} md={6}>
        <div className="font-italic mb-2 text-sm"> {t`Create date`}</div>
        <DateRangePicker
          value={[new Date(), new Date()]}
          onChange={(val) => {
            gridRef.current!.api.getColumnFilterInstance('createdAt').then((instance) => {
              instance?.setModel({
                type: 'inRange',
                dateFrom: moment(val.from as Date).format('YYYY-MM-DD HH:mm:ss'),
                dateTo: moment(val.to as Date).format('YYYY-MM-DD HH:mm:ss'),
              });
              gridRef.current!.api.onFilterChanged();
            });
          }}
        />
      </Col>
      <Col xs={12} sm={8} md={4} className="pl-4">
        <div className="font-italic mb-2 text-sm"> {t`Contract number`}</div>
        <Input placeholder={t`Contract number`} onChange={(e) => setContractNumber(e.target.value)} />
      </Col>
    </Row>
  );
}
