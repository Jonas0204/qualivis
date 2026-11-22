import { type FormEvent, useState } from 'react';
import { Divider } from '../../../ui/Divider/Divider';
import { DropdownMenu } from '../../../ui/DropdownMenu/DropdownMenu';
import { OrderPriorityIcon } from './OrderPriorityIcon';

type OrderEmptyStateProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export const OrderEmptyState = ({ label, size }: OrderEmptyStateProps) => {
  const [expanded, setExpanded] = useState(false);
  const [draft, setDraft] = useState('');

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  return (
    <span className="order-empty-state">
      <OrderPriorityIcon label="Order priority icon" />
      <DropdownMenu variant="ghost" />
      <Divider />
      <button type="submit" onClick={handleSubmit}>Save</button>
    </span>
  );
};
