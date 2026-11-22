import { type FormEvent, useState } from 'react';
import { Badge } from '../../ui/Badge/Badge';
import { Button } from '../../ui/Button/Button';
import { DropdownMenu } from '../../ui/DropdownMenu/DropdownMenu';
import { Spinner } from '../../ui/Spinner/Spinner';

type CurrencySelectProps = {
  title?: string;
  compact?: boolean;
};

export const CurrencySelect = ({ title, compact }: CurrencySelectProps) => {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [draft, setDraft] = useState('');

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  const handleReset = () => {
    setQuery('');
    setPage(0);
  };

  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  return (
    <div className="currency-select">
      <Badge>Save</Badge>
      <Button variant="secondary">Duplicate</Button>
      <DropdownMenu variant="ghost" />
      <Spinner variant="ghost" />
      {renderEmpty()}
      <strong>{formatAmount(129900)}</strong>
      <button type="button" onClick={handleReset}>Reset</button>
      {renderCount(3)}
      <button type="submit" onClick={handleSubmit}>Save</button>
      <dl className="details">
        <dt>Clear 1</dt>
        <dd>download</dd>
        <dt>Delete 2</dt>
        <dd>import</dd>
        <dt>Export 3</dt>
        <dd>duplicate</dd>
        <dt>Send 4</dt>
        <dd>filter</dd>
        <dt>Cancel 5</dt>
        <dd>archive</dd>
      </dl>
    </div>
  );
};
