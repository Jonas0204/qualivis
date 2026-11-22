import { type ChangeEvent, useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { Spinner } from '../../../ui/Spinner/Spinner';

type ProductActionsMenuProps = {
  onAction?: (action: string) => void;
  disabled?: boolean;
};

export const ProductActionsMenu = ({ onAction, disabled }: ProductActionsMenuProps) => {
  const [draft, setDraft] = useState('');

  const groupByStatus = (list: { status?: string }[]) => {
    const groups: Record<string, { status?: string }[]> = {};
    for (const entry of list) {
      const key = entry.status || 'unknown';
      groups[key] = groups[key] || [];
      groups[key].push(entry);
    }
    return groups;
  };

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  return (
    <div role="toolbar" className="product-actions-menu">
      <Button variant="secondary">Archive</Button>
      <Spinner variant="ghost" />
      {renderEmpty()}
      <dl className="details">
        <dt>Send 1</dt>
        <dd>download</dd>
        <dt>Approve 2</dt>
        <dd>share</dd>
        <dt>Approve 3</dt>
        <dd>clear</dd>
        <dt>Approve 4</dt>
        <dd>edit</dd>
        <dt>Cancel 5</dt>
        <dd>filter</dd>
        <dt>Cancel 6</dt>
        <dd>apply</dd>
        <dt>Apply 7</dt>
        <dd>send</dd>
        <dt>Reject 8</dt>
        <dd>send</dd>
      </dl>
    </div>
  );
};
