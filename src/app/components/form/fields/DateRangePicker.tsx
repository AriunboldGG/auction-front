import * as React from 'react';
import { DatePicker, DatePickerProps } from 'antd';
import dayjs, { Dayjs } from 'dayjs';

const defaultDate = [dayjs().startOf('month'), dayjs().endOf('month')];

// const startOfDay = (value: Dayjs) => dayjs(value).startOf('day').toDate();
// const endOfDay = (value: Dayjs) => dayjs(value).endOf('day').toDate();

export interface DatesRangeProps {
  from: Date | Dayjs;
  to: Date | Dayjs;
}

type DateOrDayjs = [Date, Date] | [Dayjs, Dayjs];

export interface RangeDatePickerProps extends Omit<DatePickerProps, 'onChange' | 'value'> {
  onChange?: (value: DatesRangeProps) => void;
  value?: DateOrDayjs;
  // customRanges?: any;
}

const rangePresets: {
  label: string;
  value: [Dayjs, Dayjs];
}[] = [
  { label: 'Last 7 Days', value: [dayjs().add(-7, 'd'), dayjs()] },
  { label: 'Last 14 Days', value: [dayjs().add(-14, 'd'), dayjs()] },
  { label: 'This Month', value: [dayjs().startOf('month'), dayjs().endOf('month')] },
  {
    label: 'Last Month',
    value: [dayjs().subtract(1, 'month').startOf('month'), dayjs().subtract(1, 'month').endOf('month')],
  },
  { label: 'Last 3 Months', value: [dayjs().subtract(3, 'month').startOf('month'), dayjs()] },
  { label: 'This Year', value: [dayjs().subtract(1, 'year').startOf('year'), dayjs()] },
];

export default function DateRangePicker({
  value,
  onChange,
  // customRanges = undefined,
  picker = 'date',
  size = 'middle',
  allowClear = false,
  style = {},
  ...rest
}: RangeDatePickerProps) {
  const { RangePicker } = DatePicker;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [dateRange, setDateRange] = React.useState<any>(value ? [dayjs(value[0]), dayjs(value[1])] : defaultDate);

  return (
    <RangePicker
      allowClear={allowClear}
      picker={picker}
      size={size}
      format="YYYY-MM-DD"
      value={dateRange}
      // @ts-ignore
      presets={rangePresets}
      onChange={(values) => {
        if (!values) return;
        if (onChange) onChange({ from: dayjs(values[0]).startOf('day').toDate(), to: dayjs(values[1]).endOf('day').toDate() });
        setDateRange(values);
      }}
      style={style}
      {...rest}
    />
  );
}
