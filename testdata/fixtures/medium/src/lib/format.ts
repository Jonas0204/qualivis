const dateFormat = new Intl.DateTimeFormat('en-GB', { dateStyle: 'medium' });

export const formatDate = (value: string) => dateFormat.format(new Date(value));

export const formatMoney = (cents: number, currency = 'EUR') =>
  new Intl.NumberFormat('en-GB', { style: 'currency', currency }).format(cents / 100);

export const truncate = (text: string, length: number) =>
  text.length > length ? text.slice(0, length - 1) + '…' : text;
