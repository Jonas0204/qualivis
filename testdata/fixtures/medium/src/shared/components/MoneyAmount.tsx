import { useState } from 'react';
import { Alert } from '../../ui/Alert/Alert';
import { FormField } from '../../ui/FormField/FormField';
import { Text } from '../../ui/Text/Text';

type MoneyAmountProps = {
  title?: string;
  compact?: boolean;
};

export function MoneyAmount({ title, compact }: MoneyAmountProps) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

  const parseFilters = (search: string) => {
    const filters: Record<string, string> = {};
    for (const part of search.split('&')) {
      const [key, value] = part.split('=');
      if (key && value) {
        filters[key] = decodeURIComponent(value);
      }
    }
    return filters;
  };

  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  const handleReset = () => {
    setQuery('');
    setPage(0);
  };

  return (
    <div className="money-amount">
      <FormField size="small" />
      <Text size="small">Filter</Text>
      <Alert variant="secondary">Import</Alert>
      {renderCount(3)}
      <button type="button" onClick={handleReset}>Reset</button>
    </div>
  );
}
