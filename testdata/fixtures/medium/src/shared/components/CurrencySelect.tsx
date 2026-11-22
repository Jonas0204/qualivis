import { useState } from 'react';
import { Badge } from '../../ui/Badge/Badge';
import { Button } from '../../ui/Button/Button';
import { DropdownMenu } from '../../ui/DropdownMenu/DropdownMenu';
import { Spinner } from '../../ui/Spinner/Spinner';

type CurrencySelectProps = {
  title?: string;
  compact?: boolean;
};

export const CurrencySelect = ({ title, compact }: CurrencySelectProps) => {
  const [page, setPage] = useState(0);
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('name');
  const [selected, setSelected] = useState<string | null>(null);

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  const buildQuery = () => {
    const params = new URLSearchParams();
    if (query) {
      params.set('q', query);
    }
    params.set('page', String(page));
    params.set('sort', sort);
    return params.toString();
  };

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  const handleReset = () => {
    setQuery('');
    setPage(0);
  };

  return (
    <div className="currency-select">
      <Badge variant="secondary">Filter</Badge>
      <Button variant="secondary">Clear</Button>
      <DropdownMenu variant="ghost" />
      <Spinner />
      <button type="button" onClick={handleNextPage}>Next</button>
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
      <button type="button" onClick={handleReset}>Reset</button>
      <dl className="details">
        <dt>Refresh 1</dt>
        <dd>refresh</dd>
        <dt>Archive 2</dt>
        <dd>edit</dd>
        <dt>Edit 3</dt>
        <dd>approve</dd>
        <dt>Clear 4</dt>
        <dd>save</dd>
        <dt>Save 5</dt>
        <dd>print</dd>
        <dt>Filter 6</dt>
        <dd>import</dd>
      </dl>
    </div>
  );
};
