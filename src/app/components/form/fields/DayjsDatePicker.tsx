import * as React from 'react';
import { DatePicker, DatePickerProps } from 'antd';
// import locale_us from 'antd/es/date-picker/locale/en_US';
// TODO: implement locale functions
import locale from 'antd/es/date-picker/locale/mn_MN';
import dayjs from 'dayjs';
import { has } from 'lodash';

export interface DayjsDatePickerProps extends Omit<DatePickerProps, 'onChange' | 'value'> {
  onChange?: (value?: string | null) => void;
  value?: Date;
  showTime?: object | boolean;
}

export function DayjsDatePicker({ value, onChange, format, showTime, ...rest }: DayjsDatePickerProps) {
  return (
    <DatePicker
      style={{ width: '100%' }}
      value={value ? dayjs(value, format ? format.toString() : undefined) : undefined}
      format={format}
      showTime={showTime}
      locale={locale}
      placeholder="Select date"
      onChange={(v) => {
        if (format && !has(showTime, 'defaultValue')) {
          onChange?.(v ? v.format(format.toString()) : v);
        } else {
          onChange?.(v ? v.toISOString() : v);
        }
      }}
      {...rest}
    />
  );
}
