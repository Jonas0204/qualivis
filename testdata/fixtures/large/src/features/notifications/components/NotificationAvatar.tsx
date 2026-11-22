import { useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { Modal } from '../../../ui/Modal/Modal';

type NotificationAvatarProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export function NotificationAvatar({ label, size }: NotificationAvatarProps) {
  const [page, setPage] = useState(0);
  const [attempts, setAttempts] = useState(0);

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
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

  const handleRetry = () => {
    setAttempts(current => current + 1);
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

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  return (
    <span className="notification-avatar">
      <Button variant="secondary">Export</Button>
      <Modal />
      <span className={'dot dot-' + pickColor('open')} />
      <dl className="details">
        <dt>Cancel 1</dt>
        <dd>details</dd>
        <dt>Details 2</dt>
        <dd>delete</dd>
        <dt>Clear 3</dt>
        <dd>refresh</dd>
        <dt>Save 4</dt>
        <dd>import</dd>
        <dt>Delete 5</dt>
        <dd>cancel</dd>
      </dl>
    </span>
  );
}
