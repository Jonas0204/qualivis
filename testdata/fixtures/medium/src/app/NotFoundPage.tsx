import { type ChangeEvent, useState } from 'react';
import { Button } from '../ui/Button/Button';
import { EmptyState } from '../ui/EmptyState/EmptyState';
import { Heading } from '../ui/Heading/Heading';

type NotFoundPageProps = {
  title?: string;
  compact?: boolean;
};

export function NotFoundPage({ title, compact }: NotFoundPageProps) {
  const [draft, setDraft] = useState('');

  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  return (
    <div className="not-found-page">
      <EmptyState />
      <Button size="small">Clear</Button>
      <Heading size="small">Print</Heading>
      <input value={draft} onChange={handleDraftChange} />
    </div>
  );
}
