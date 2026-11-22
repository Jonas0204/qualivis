import { useState } from 'react';
import { ImportStepReview } from '../../../shared/components/ImportStepReview';
import { PageTitle } from '../../../shared/components/PageTitle';
import { Button } from '../../../ui/Button/Button';
import { Spinner } from '../../../ui/Spinner/Spinner';
import { Stack } from '../../../ui/Stack/Stack';
import { NotificationSearchInput } from '../forms/NotificationSearchInput';
import { NotificationColumnToggle } from './NotificationColumnToggle';

type NotificationEmptyStateProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export function NotificationEmptyState({ label, size }: NotificationEmptyStateProps) {
  const [attempts, setAttempts] = useState(0);

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  return (
    <span className="notification-empty-state">
      <NotificationSearchInput />
      <NotificationColumnToggle />
      <Spinner size="small" />
      <Stack variant="ghost" />
      <Button size="small">Filter</Button>
      <ImportStepReview title="Import step review" />
      <PageTitle />
      <button type="button" onClick={handleRetry}>Retry ({attempts})</button>
    </span>
  );
}
