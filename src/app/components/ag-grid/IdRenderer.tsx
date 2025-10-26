/* eslint-disable @typescript-eslint/no-explicit-any */
import * as React from 'react';
import { ICellRendererParams } from '@ag-grid-community/core';
import { Button } from 'antd';

import Link from '@/components/link';

const IdRender = ({
  value,
  data,
  onClick,
  link,
  formatValue,
}: ICellRendererParams & {
  onClick?: (data: any) => void;
  link: (data: any) => string;
  formatValue?: (value: any) => string; // Optional type
}) => {
  if (value === undefined) return <i className="fa-spinner fa-spin" />;

  if (link)
    return (
      <Link className="ant-btn ant-btn-link ant-btn-sm" href={link(data)}>
        {formatValue ? formatValue(value) : value} {/* Safely call formatValue */}
      </Link>
    );

  if (onClick)
    return (
      <Button type="link" size="small" onClick={() => onClick(data)}>
        {value}
      </Button>
    );

  if (!value) return '';

  return value;
};

export default IdRender;
