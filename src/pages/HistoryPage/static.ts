import { OrderList } from '../../types/serverType';

export const historyColumns = [
  { key: 'orderId', label: '거래 ID', width: '20%', align: 'left' as const },
  {
    key: 'orderedAt',
    label: '거래 일시',
    width: '20%',
    align: 'left' as const,
    render: (value: string) => {
      const date = new Date(value);
      return date.toLocaleString('ko-KR', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
      });
    }
  },
  {
    key: 'fromAmount',
    label: '매수 금액',
    width: '20%',
    align: 'right' as const,
    render: (value: number, row: OrderList) => {
      const symbol = row.fromCurrency === 'KRW' ? '₩' : row.fromCurrency === 'USD' ? '$' : '¥';
      return `${symbol} ${Number(value).toLocaleString()}`;
    }
  },
  {
    key: 'appliedRate',
    label: '체결 환율',
    width: '20%',
    align: 'right' as const,
    render: (value: number) => Number(value).toLocaleString()
  },
  {
    key: 'toAmount',
    label: '매도 금액',
    width: '20%',
    align: 'right' as const,
    render: (value: number, row: OrderList) => {
      const symbol = row.toCurrency === 'KRW' ? '₩' : row.toCurrency === 'USD' ? '$' : '¥';
      return `${symbol} ${Number(value).toLocaleString()}`;
    }
  }
];
