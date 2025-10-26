import React from 'react';
import { ICellRendererParams } from '@ag-grid-community/core';
import { Tooltip } from 'antd';

import { truncateString } from '@/utils/helpers';

export default function V3Payments({ data }: ICellRendererParams) {
  return (
    <Tooltip title={data.v3Payments}>
      <span>{data.v3Payments ? truncateString(data.v3Payments, 200) : 'Loading'}</span>
    </Tooltip>
  );
}
