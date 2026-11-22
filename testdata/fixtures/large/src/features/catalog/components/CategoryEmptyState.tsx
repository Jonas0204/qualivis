import { type ChangeEvent, useState } from 'react';
import { Alert } from '../../../ui/Alert/Alert';
import { CategoryPicker } from '../forms/CategoryPicker';

type CategoryEmptyStateProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export function CategoryEmptyState({ label, size }: CategoryEmptyStateProps) {
  const [draft, setDraft] = useState('');

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  return (
    <span className="category-empty-state">
      <CategoryPicker />
      <Alert variant="secondary">Import</Alert>
      <input value={draft} onChange={handleDraftChange} />
    </span>
  );
}
