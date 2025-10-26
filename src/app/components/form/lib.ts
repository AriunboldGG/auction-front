/* eslint-disable @typescript-eslint/no-explicit-any */
import { cloneDeep, get, set } from 'lodash';

export type ParserKey = 'number' | 'bool' | 'int' | 'datetime';

type AnyValue = Record<string, any>;

const parser: Record<ParserKey, (val: any) => any> = {
  number(value: string) {
    return Number(value);
  },

  bool(v: any) {
    if (['false', '0', 'no', 0, false].includes(v)) return false;
    return !!v;
  },

  int(value: any) {
    return parseInt(value, 10);
  },

  datetime(value: any) {
    return new Date(value);
  },
};

export function withParser(object: AnyValue, parserObj: Record<string, ParserKey>) {
  const data = cloneDeep(object);
  Object.entries(parserObj).forEach(([key, value]) => {
    const val = get(data, key);
    if (val && parser[value]) set(data, key, parser[value](val));
  });
  return data;
}

export type ParserObject = Record<string, ParserKey | 1>;

export function withPickParser(object: AnyValue, parserObj: ParserObject) {
  const data = {};
  Object.entries(parserObj).forEach(([key, value]) => {
    const val = get(object, key);
    if (value === 1) set(data, key, val);
    else if (val && parser[value]) set(data, key, parser[value](val));
    else if (val !== undefined) set(data, key, val);
  });
  return data;
}
