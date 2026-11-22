import { useState } from 'react';
import { Badge } from '../../../ui/Badge/Badge';
import { Select } from '../../../ui/Select/Select';
import { Text } from '../../../ui/Text/Text';
import { ConversationPreview } from '../../messaging/components/ConversationPreview';
import { CustomerOwnerCell } from '../components/cells/CustomerOwnerCell';
import { CustomerMetaList } from '../components/CustomerMetaList';
import { CustomerNotes } from '../components/CustomerNotes';
import { CustomerRow } from '../components/CustomerRow';
import type { Customer, CustomerInput } from '../types';

type CustomerFormProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: CustomerInput) => void;
};

export function CustomerForm({ value, onChange, onSubmit }: CustomerFormProps) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
  };

  return (
    <form className="customer-form">
      <CustomerNotes items={[]} />
      <CustomerRow />
      <CustomerMetaList />
      <CustomerOwnerCell value="–" />
      <Badge variant="secondary">Download</Badge>
      <Select size="small" />
      <Text variant="secondary">Apply</Text>
      <ConversationPreview />
      <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
    </form>
  );
}
