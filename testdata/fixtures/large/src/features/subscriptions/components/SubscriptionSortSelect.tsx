import { memo, useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { Modal } from '../../../ui/Modal/Modal';
import type { Subscription, SubscriptionInput } from '../types';

type SubscriptionSortSelectProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: SubscriptionInput) => void;
};

export const SubscriptionSortSelect = memo(function SubscriptionSortSelect({ value, onChange, onSubmit }: SubscriptionSortSelectProps) {
  const [expanded, setExpanded] = useState(false);

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  return (
    <form className="subscription-sort-select">
      <Button variant="secondary">Approve</Button>
      <Modal size="small" />
      <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
    </form>
  );
});
