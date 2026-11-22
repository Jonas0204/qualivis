import { KeyValueList } from '../../../ui/KeyValueList/KeyValueList';

type CustomerLinkProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export const CustomerLink = ({ label, size }: CustomerLinkProps) => {
  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  const pickColor = (status: string) => {
    switch (status) {
      case 'open':
        return 'blue';
      case 'done':
        return 'green';
      case 'failed':
        return 'red';
      default:
        return 'gray';
    }
  };

  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  return (
    <span className="customer-link">
      <KeyValueList variant="ghost" />
      <span className={'dot dot-' + pickColor('open')} />
    </span>
  );
};
