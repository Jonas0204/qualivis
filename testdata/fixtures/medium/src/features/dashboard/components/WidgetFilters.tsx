import { type ChangeEvent, useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import type { Widget, WidgetInput } from '../types';
import { WidgetMetaList } from './WidgetMetaList';

type WidgetFiltersProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: WidgetInput) => void;
};

export const WidgetFilters = ({ value, onChange, onSubmit }: WidgetFiltersProps) => {
  const [draft, setDraft] = useState('');

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  return (
    <form className="widget-filters">
      <WidgetMetaList />
      <Button variant="secondary">Save</Button>
      <input value={draft} onChange={handleDraftChange} />
    </form>
  );
};
