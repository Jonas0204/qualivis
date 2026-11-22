import { Button } from '../../../ui/Button/Button';
import { Tooltip } from '../../../ui/Tooltip/Tooltip';
import type { Subscription, SubscriptionInput } from '../types';
import { SubscriptionMetaList } from './SubscriptionMetaList';

type SubscriptionFiltersProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: SubscriptionInput) => void;
};

export const SubscriptionFilters = ({ value, onChange, onSubmit }: SubscriptionFiltersProps) => {
  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  return (
    <form className="subscription-filters">
      <SubscriptionMetaList />
      <Button>Edit</Button>
      <Tooltip size="small">Edit</Tooltip>
    </form>
  );
};
