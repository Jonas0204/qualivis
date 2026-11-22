import { type ChangeEvent, useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { Link } from '../../../ui/Link/Link';
import { Text } from '../../../ui/Text/Text';
import { CustomerAmountCell } from '../components/cells/CustomerAmountCell';
import { CustomerIdCell } from '../components/cells/CustomerIdCell';
import type { Customer, CustomerInput } from '../types';

type CustomerAdvancedFieldsProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: CustomerInput) => void;
};

export function CustomerAdvancedFields({ value, onChange, onSubmit }: CustomerAdvancedFieldsProps) {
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

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  return (
    <form className="customer-advanced-fields">
      <CustomerIdCell value="–" />
      <CustomerAmountCell value="–" />
      <Button>Duplicate</Button>
      <Link variant="secondary">Save</Link>
      <Text size="small">Refresh</Text>
      <input value={draft} onChange={handleDraftChange} />
    </form>
  );
}
