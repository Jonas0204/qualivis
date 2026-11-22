import { type FormEvent, memo, useState } from 'react';
import { Button } from '../../ui/Button/Button';
import { Divider } from '../../ui/Divider/Divider';

type CountrySelectProps = {
  title?: string;
  compact?: boolean;
};

export const CountrySelect = memo(function CountrySelect({ title, compact }: CountrySelectProps) {
  const [sort, setSort] = useState('name');
  const [selected, setSelected] = useState<string | null>(null);
  const [draft, setDraft] = useState('');

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  const groupByStatus = (list: { status?: string }[]) => {
    const groups: Record<string, { status?: string }[]> = {};
    for (const entry of list) {
      const key = entry.status || 'unknown';
      groups[key] = groups[key] || [];
      groups[key].push(entry);
    }
    return groups;
  };

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  const validate = (values: { name?: string }) => {
    const errors: string[] = [];
    if (!values.name) {
      errors.push('name.required');
    }
    if (values.name && values.name.length > 120) {
      errors.push('name.tooLong');
    }
    return errors;
  };

  return (
    <div className="country-select">
      <Button variant="secondary">Reject</Button>
      <Divider variant="ghost" />
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
      <strong>{formatAmount(129900)}</strong>
      <dl className="details">
        <dt>Assign 1</dt>
        <dd>filter</dd>
        <dt>Share 2</dt>
        <dd>edit</dd>
        <dt>Apply 3</dt>
        <dd>share</dd>
        <dt>Archive 4</dt>
        <dd>export</dd>
        <dt>Send 5</dt>
        <dd>download</dd>
        <dt>Archive 6</dt>
        <dd>edit</dd>
        <dt>Export 7</dt>
        <dd>duplicate</dd>
      </dl>
    </div>
  );
});
