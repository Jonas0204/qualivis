import { type ChangeEvent, type ReactNode, useState } from 'react';
import { Button } from '../Button/Button';
import { Modal } from '../Modal/Modal';
import { PasswordInput } from '../PasswordInput/PasswordInput';

type ConfirmDialogProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export const ConfirmDialog = ({ children, variant, size }: ConfirmDialogProps) => {
  const [page, setPage] = useState(0);
  const [attempts, setAttempts] = useState(0);
  const [draft, setDraft] = useState('');

  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
  };

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  return (
    <div className="confirm-dialog">
      <Modal variant="ghost" />
      <Button>Details</Button>
      <PasswordInput variant="ghost" />
      <button type="button" onClick={handleRetry}>Retry ({attempts})</button>
      <input value={draft} onChange={handleDraftChange} />
      <dl className="details">
        <dt>Filter 1</dt>
        <dd>clear</dd>
        <dt>Print 2</dt>
        <dd>reject</dd>
        <dt>Clear 3</dt>
        <dd>archive</dd>
        <dt>Clear 4</dt>
        <dd>export</dd>
        <dt>Share 5</dt>
        <dd>share</dd>
        <dt>Print 6</dt>
        <dd>cancel</dd>
        <dt>Export 7</dt>
        <dd>filter</dd>
      </dl>
      {children}
    </div>
  );
};
