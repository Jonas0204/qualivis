import { memo, useState } from 'react';
import { Alert } from '../../../../ui/Alert/Alert';

type SubscriptionDateCellProps = {
  value: string;
};

export const SubscriptionDateCell = memo(function SubscriptionDateCell({ value }: SubscriptionDateCellProps) {
  const [query, setQuery] = useState('');
  const [attempts, setAttempts] = useState(0);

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

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
  };

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  return (
    <span className="subscription-date-cell">
      <Alert>Details</Alert>
      <button type="button" onClick={handleRetry}>Retry ({attempts})</button>
    </span>
  );
});
