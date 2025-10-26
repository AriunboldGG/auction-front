import type { ICellRendererParams } from '@ag-grid-community/core';
import { Button } from 'antd';

import Link from '@/components/link';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function IDCellRenderer<TData = Record<string, any>, TValue = any>({
  value,
  data,
  onClick,
  link,
  gid,
}: ICellRendererParams<TData, TValue> & {
  onClick?: (data?: TData) => void;
  link: (data?: TData) => string;
  gid?: boolean;
}) {
  if (value === undefined) return <i className="fa-spinner fa-spin" />;
  if (!value) return '';
  const newValue = gid ? atob(`${value}`).split('/').at(-1) : value;
  if (link)
    return (
      <Link className="ant-btn ant-btn-link ant-btn-sm" href={link(data)}>
        {newValue as string}
      </Link>
    );
  if (onClick)
    return (
      <Button type="link" size="small" onClick={() => onClick(data)}>
        {newValue as string}
      </Button>
    );

  return newValue;
}
