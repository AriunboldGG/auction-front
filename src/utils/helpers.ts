import { ExcelStyle, ProcessCellForExportParams } from '@ag-grid-community/core';
import { cloneDeep, get, indexOf, isEmpty, set, times } from 'lodash';

export function dateFormat(dateString: string | Date): string {
  if (!dateString) return '';
  const d = new Date(dateString);
  return `${d.getFullYear()}/${`0${d.getMonth() + 1}`.slice(-2)}/${`0${d.getDate()}`.slice(-2)} ${`0${d.getHours()}`.slice(
    -2,
  )}:${`0${d.getMinutes()}`.slice(-2)}`;
}
export function dateFormatWithoutTime(dateString: string | Date): string {
  if (!dateString) return '';
  const d = new Date(dateString);
  return `${d.getFullYear()}-${`0${d.getMonth() + 1}`.slice(-2)}-${`0${d.getDate()}`.slice(-2)}`;
}

export function convertISOToDate(isoString: string) {
  const date = new Date(isoString);
  const day = date.getDate().toString().padStart(2, '0');
  const month = date.toLocaleString('default', { month: 'short' });

  const year = date.getFullYear();
  return `${month} ${day}, ${year}`;
}

export function timePart(dateString: string | Date): string {
  if (!dateString) return '';
  const d = new Date(dateString);
  return `${`0${d.getHours()}`.slice(-2)}:${`0${d.getMinutes()}`.slice(-2)}`;
}
export function datePart(dateString: string | Date) {
  if (!dateString) return '';
  const d = new Date(dateString);
  return `${d.getFullYear()}/${`0${d.getMonth() + 1}`.slice(-2)}/${`0${d.getDate()}`.slice(-2)}`;
}
export function monthDatePart(dateString: string | Date) {
  if (!dateString) return '';
  const d = new Date(dateString);
  return `${`0${d.getMonth() + 1}`.slice(-2)}/${`0${d.getDate()}`.slice(-2)}`;
}

export function bytesToSize(bytes: number) {
  if (!bytes) return '';
  const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
  if (bytes === 0) return '0 Byte';
  const i = parseInt(Math.floor(Math.log(bytes) / Math.log(1024)).toFixed(0), 10);
  return `${(bytes / 1024 ** i).toFixed(2)} ${sizes[i]}`;
}

export function bytesMNT(money: number | string) {
  if (!money) return '';
  const sizes = ['₮', 'мянга ₮', 'сая ₮', 'тэрбум ₮', 'ихнаяд ₮'];
  if (money === 0 || money === '0') return '0 ₮';
  const i = parseInt(Math.floor(Math.log(Number(money)) / Math.log(1000)).toFixed(0), 10);
  return `${(Number(money) / 1000 ** i).toFixed(1).replace(/\.0$/, '')} ${sizes[i]}`;
}

export function actnColor(li: any) {
  if (!li) return '#fff4cd';
  if (li.is_digital) return '#85cdff';
  if (li.actn === 'taken') return '#c9f0d7';
  if (li.actn === 'no_stock') return '#ffcfcf';
  if (li.actn === 'ready') return '#85cdff';
  return '#fff4cd';
}

export function getClipboardValue({ value }: ProcessCellForExportParams) {
  try {
    return JSON.parse(value);
  } catch (e: any) {
    return value;
  }
}
export function processCellForClipboard({ value }: any) {
  if (value === null) return '';
  if (typeof value === 'object') return JSON.stringify(value);
  return value;
}

export function syntaxHighlight(json: string) {
  if (!json) return '';
  const str = json.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  return str.replace(
    /("(\\u[\dA-Za-z]{4}|\\[^u]|[^"\\])*"(\s*:)?|\b(true|false|null)\b|-?\d+(?:\.\d*)?(?:[Ee][+-]?\d+)?)/g,
    (match) => {
      let cls = 'number';
      if (/^"/.test(match)) {
        if (/:$/.test(match)) cls = 'key';
        else cls = 'string';
      } else if (/true|false/.test(match)) cls = 'boolean';
      else if (/null/.test(match)) cls = 'null';
      return `<span class="${cls}">${match}</span>`;
    },
  );
}

export function slugify(string: string) {
  if (!string) return '';
  const a = 'àáäâãåăæąçćčđďèéěėëêęğǵḧìíïîįłḿǹńňñòóöôœøṕŕřßşśšșťțùúüûǘůűūųẃẍÿýźžż·/_,:;';
  const b = 'aaaaaaaaacccddeeeeeeegghiiiiilmnnnnooooooprrsssssttuuuuuuuuuwxyyzzz------';
  const p = new RegExp(a.split('').join('|'), 'g');

  return `/${string
    .toString()
    .toLowerCase()
    .replace(/\s+/g, '-') // Replace spaces with -
    .replace(p, (c) => b.charAt(a.indexOf(c))) // Replace special characters
    .replace(/&/g, '-and-') // Replace & with 'and'
    .replace(/[^\w-]+/g, '') // Remove all non-word characters
    .replace(/--+/g, '-') // Replace multiple - with single -
    .replace(/^-+/, '') // Trim - from start of text
    .replace(/-+$/, '')}`;
  // Trim - from end of text
}

export function humanDiff(value: Date, maxOnly = false) {
  if (!value) return 'now';
  const suff = value > new Date() ? 'later' : 'ago';
  let diff = Math.abs(value.getTime() - new Date().getTime()) / 1000;
  const timeLeft = { years: 0, days: 0, hours: 0, min: 0, sec: 0 };
  // calculate time difference between now and expected date
  if (diff >= 365.25 * 86400) {
    // 365.25 * 24 * 60 * 60
    timeLeft.years = Math.floor(diff / (365.25 * 86400));
    diff -= timeLeft.years * 365.25 * 86400;
  }
  if (diff >= 86400) {
    // 24 * 60 * 60
    timeLeft.days = Math.floor(diff / 86400);
    diff -= timeLeft.days * 86400;
  }
  if (diff >= 3600) {
    // 60 * 60
    timeLeft.hours = Math.floor(diff / 3600);
    diff -= timeLeft.hours * 3600;
  }
  if (diff >= 60) {
    timeLeft.min = Math.floor(diff / 60);
    diff -= timeLeft.min * 60;
  }
  timeLeft.sec = diff;
  let str = '';

  if (maxOnly) {
    if (timeLeft.years > 0) str += `${timeLeft.years} years`;
    else if (timeLeft.days > 0) str += ` ${timeLeft.days} days`;
    else if (timeLeft.hours > 0) str += ` ${timeLeft.hours} hours`;
    else if (timeLeft.min > 0) str += ` ${timeLeft.min} minutes`;

    if (str === '') return 'now';
    if (str[-1] === 'т') str += ` ${suff}`;
    else str += ` ${suff}`;
    return str;
  }

  if (timeLeft.years > 0) str += `${timeLeft.years} years`;
  if (timeLeft.days > 0) str += ` ${timeLeft.days} days`;
  if (timeLeft.hours > 0) str += ` ${timeLeft.hours} hours`;
  if (timeLeft.min > 0) str += ` ${timeLeft.min} minutes`;

  if (str === '') return 'now';
  if (str[-1] === 'т') str += ` ${suff}`;
  else str += ` ${suff}`;
  return str;
}

export const inListCustomFilter = {
  filterParams: {
    filterOptions: ['startsWith', 'contains', 'equals', 'notEqual', 'endsWith', 'notContains', 'isEmpty', 'inList'],
    textCustomComparator: (filter: string, value: any, filterText: any) => {
      const filterTextLowerCase = filterText.toLowerCase();
      const valueLowerCase = value.toString().toLowerCase();

      if (filter === 'contains') return valueLowerCase.indexOf(filterTextLowerCase) >= 0;
      if (filter === 'notContains') return valueLowerCase.indexOf(filterTextLowerCase) === -1;
      if (filter === 'equals') return valueLowerCase === filterTextLowerCase;
      if (filter === 'notEqual') return valueLowerCase !== filterTextLowerCase;
      if (filter === 'startsWith') return valueLowerCase.indexOf(filterTextLowerCase) === 0;
      if (filter === 'endsWith') {
        const index = valueLowerCase.lastIndexOf(filterTextLowerCase);
        return index >= 0 && index === valueLowerCase.length - filterTextLowerCase.length;
      }
      if (filter === 'inList') {
        const numbers = filterTextLowerCase.split(/,|\s/);
        return indexOf(numbers, valueLowerCase) >= 0;
      }

      if (filter === 'isEmpty') return filterTextLowerCase === '1' ? isEmpty(valueLowerCase) : !isEmpty(valueLowerCase);

      return false;
    },
  },
};

export const filterOptions = [
  'startsWith',
  'contains',
  'equals',
  'notEqual',
  'endsWith',
  'notContains',
  {
    displayKey: 'null',
    displayName: 'Empty',
    predicate: (cellValue: any) => cellValue == null,
    numberOfInputs: 0,
  },
  'inList',
];

export function generateShortID(length = 6, ids: string[] = []): string {
  let result = '';
  const characters = 'abcdefghijklmnopqrstuvwxyz0123456789';
  const charactersLength = characters.length;
  for (let i = 0; i < length; i += 1) result += characters.charAt(Math.floor(Math.random() * charactersLength));
  if (ids.includes(result)) return generateShortID(length, ids);
  return result;
}

export const formatMoney = (value: string | number, currency = '₮', fixed = 0) => {
  if (typeof value === 'undefined') return value;
  const re = `\\d(?=(\\d{${3}})+(\\.\\d*[0-9])?$)`;
  if (currency === '$')
    return `${currency}${Number(value)
      .toFixed(fixed)
      .replace(new RegExp(re, 'g'), '$&,')
      .replace(/(\.\d*[1-9])0+$|\.0*$/, '$1')}`.trim();
  return `${Number(value)
    .toFixed(fixed)
    .replace(new RegExp(re, 'g'), '$&,')
    .replace(/(\.\d*[1-9])0+$|\.0*$/, '$1')} ${currency}`.trim();
};

export const valueFormatter = ({ value }: any) => formatMoney(value);

export function withParser(object: any, parserObj: Record<string, ParserKey>) {
  const data = cloneDeep(object);
  Object.entries(parserObj).forEach(([key, value]) => {
    const val = get(data, key);
    if (val && parser[value]) set(data, key, parser[value](val));
  });
  return data;
}
export type ParserObject = Record<string, ParserKey | 1>;

export function withPickParser(object: any, parserObj: ParserObject) {
  const data = {};
  Object.entries(parserObj).forEach(([key, value]) => {
    const val = get(object, key);
    if (value === 1) set(data, key, val);
    else if (val && parser[value]) set(data, key, parser[value](val));
    else if (val !== undefined) set(data, key, val);
  });
  return data;
}

// checks user has any system role
export function hasRole(role: string[], obj: any) {
  if (!obj) return false;
  const role2 = obj.roles;
  if (!role || !role2) return false;
  return role.filter((value) => role2.indexOf(value) !== -1).length > 0;
}

// checks user is system admin
export function isSysAdmin(obj: any) {
  return hasRole(['admin'], obj);
}

// shoppy temporary admin
export function isShopAdmin(obj: any) {
  return hasRole(['shop_admin'], obj);
}

export type ParserKey = 'number' | 'bool' | 'int' | 'datetime';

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

export const excelStyles: ExcelStyle[] = [
  { id: 'header', font: { bold: true }, interior: { color: '#dadada', pattern: 'Solid' } },
  { id: 'grouped', font: { bold: true }, interior: { color: '#e6e6e6', pattern: 'Solid' } },
  {
    id: 'leafGroup',
    interior: { color: '#e6e6e6', pattern: 'Solid' },
    alignment: { horizontal: 'Right', vertical: 'Center' },
  },
  { id: 'zeroDecimalNumber', numberFormat: { format: '#,##0' } },
  { id: 'boldCell', font: { bold: true } },
  { id: 'redFont', font: { bold: true, color: '#FF0000' } },
  { id: 'redColor', font: { color: '#FF0000' } },
  { id: 'greenFont', font: { bold: true, color: '#197702' } },
  { id: 'dateFormat', dataType: 'DateTime', numberFormat: { format: 'yyyy/mm/dd hh:MM' } },
];

export const ReplaceOrAdd = (arr: any[], compare: string, newVal: any) =>
  arr.reduce((t, c, i, r) => {
    let tt = [...r];
    const index = r.findIndex((cc) => cc[compare] === newVal[compare]);
    if (index > -1) tt[index] = newVal;
    else tt = [...tt, newVal];
    return tt;
  }, []);

export function defaultTimeTable() {
  return times(7, (idx) => ({ dow: idx, open_at: '09:00', close_at: '18:00', day_off: false }));
}

export function validURL(str?: string) {
  if (!str) return false;
  const pattern = new RegExp(
    '^(https?:\\/\\/)?' + // protocol
      '((([a-z\\d]([a-z\\d-]*[a-z\\d])*)\\.)+[a-z]{2,}|' + // domain name
      '((\\d{1,3}\\.){3}\\d{1,3}))' + // OR ip (v4) address
      '(\\:\\d+)?(\\/[-a-z\\d%_.~+]*)*' + // port and path
      '(\\?[;&a-z\\d%_.~+=-]*)?' + // query string
      '(\\#[-a-z\\d_]*)?$',
    'i',
  ); // fragment locator
  return pattern.test(str);
}

export function getGenderFromRegisterNum(regNum: string): string {
  return parseInt(regNum.substring(regNum.length - 2, regNum.length - 1)) % 2 === 0 ? 'female' : 'male';
}

export const eBarimtTypes: Record<string, string> = {
  undefined: '-',
  not_registered: 'Бүртгэлгүй',
  vat_payer: 'НӨАТ төлөгч',
  not_payer: 'НӨАТ төлөгч бус',
  contracted_vat_payer: 'Гэрээлсэн НӨАТ төлөгч',
  contracted_not_payer: 'Гэрээлсэн НӨАТ төлөгч бус',
  self_print: 'Өөрсдийн POS оор хэвлэдэг',
};
// export function dateFieldDefaults() {
//   return {
//     valueFormatter: ({ value }: { value: string }) => dateFormat(value),
//     filter: 'agDateColumnFilter',
//     cellClass: 'dateFormat',
//     filterParams: { newRowsAction: 'keep' },
//     editable: false,
//     width: 130,
//   };
// }

// export const makeCancelable = (promise: any, onCancel: () => void) => {
//   let rejCanceled = false;
//
//   const wrappedPromise = new Promise((resolve, reject) => {
//     promise.then(
//       (val: any) => (rejCanceled ? reject({ isCanceled: true }) : resolve(val)),
//       (error: any) => (rejCanceled ? reject({ isCanceled: true }) : reject(error)),
//     );
//   });
//   return {
//     promise: wrappedPromise,
//     cancel() {
//       onCancel();
//       rejCanceled = true;
//     },
//   };
// };

export const calculateCountdown = (endDate: string | Date) => {
  const timeLeft = {
    years: 0,
    days: 0,
    hours: 0,
    min: 0,
    sec: 0,
    millisec: 0,
  };
  let diff = (Date.parse(new Date(endDate).toString()) - Date.parse(new Date().toString())) / 1000;
  if (diff <= 0) return timeLeft;

  if (diff >= 365.25 * 86400) {
    timeLeft.years = Math.floor(diff / (365.25 * 86400));
    diff -= timeLeft.years * 365.25 * 86400;
  }
  if (diff >= 86400) {
    timeLeft.days = Math.floor(diff / 86400);
    diff -= timeLeft.days * 86400;
  }
  if (diff >= 3600) {
    timeLeft.hours = Math.floor(diff / 3600);
    diff -= timeLeft.hours * 3600;
  }
  if (diff >= 60) {
    timeLeft.min = Math.floor(diff / 60);
    diff -= timeLeft.min * 60;
  }
  timeLeft.sec = diff;

  return timeLeft;
};

export const gender: Record<string, string> = {
  male: 'Эрэгтэй',
  female: 'Эмэгтэй',
  undefined: 'Тодорхойгүй',
};

export const employeeStatus: Record<string, string> = {
  active: 'Ажилтан',
  inactive: 'Хүлээгдэж буй',
  rejected: 'Татгалзсан',
};

export const employeeRoles: Record<string, string> = {
  employee: 'Хэрэглэгч',
  manager: 'Менежер',
  finance: 'Санхүү',
  admin: 'Админ',
};

export const employeeBadgeStatus: Record<string, any> = {
  active: 'success',
  inactive: 'warning',
  rejected: 'error',
};

export const colors: Record<string, string> = {
  active: '#344fa2',
  inactive: '#f8d46a',
  rejected: '#ff4d4f',
};

export const loanStatus: Record<string, string> = {
  pending: 'Хүлээгдэж буй',
  approved: 'Шимтгэл төлсөн',
  completed: 'Олголт хийгдсэн',
  paid: 'Төлөгдсөн',
  overdue: 'Хугацаа хэтэрсэн',
  cancelled: 'Цуцлагдсан',
};

export const loanStatusColor: Record<string, string> = {
  pending: '#ffe58f',
  approved: '#b7eb8f',
  completed: '#87d068',
  paid: '#52c41a',
  overdue: '#ff4d4f',
  cancelled: '#faad14', //ff4d4f
};

export const feeStatus: Record<string, string> = {
  pending: 'Хүлээгдэж буй',
  paid: 'Төлөгдсөн',
  failed: 'Хүчингүй',
};

export const feeColors: Record<string, string> = {
  pending: '#ffe58f',
  paid: '#52c41a',
  failed: '#ff4d50',
};

export const invoiceStatus: Record<string, string> = {
  pending: 'Хүлээгдэж буй',
  paid: 'Төлөгдсөн',
  overdue: 'Хугацаа хэтэрсэн',
};

export const invoiceColors: Record<string, string> = {
  pending: '#faad14',
  paid: '#63c282',
  overdue: '#ff4d50',
};

export const userRoles: Record<string, string> = {
  user: 'Хэрэглэгч',
  moderator: 'Модератор',
  admin: 'Админ',
};

export const transferStatus: Record<string, string> = {
  pending: 'Хүлээгдэж буй',
  sending: 'Илгээж буй',
  sent: 'Амжиллтай',
  failed: 'Амжилтгүй',
};

export const transferColors: Record<string, string> = {
  pending: '#faad14',
  sending: '#ffe58f',
  sent: '#52c41a',
  failed: '#ff4d50',
};

export function truncateString(str: string, num: number) {
  if (str.length <= num) {
    return str;
  } else {
    return `${str.slice(0, num)}...`;
  }
}
