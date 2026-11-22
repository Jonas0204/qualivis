import { type FormEvent, useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { Checkbox } from '../../../ui/Checkbox/Checkbox';
import { IntegrationGeneralFields } from '../forms/IntegrationGeneralFields';
import type { Integration } from '../types';
import { IntegrationNotes } from './IntegrationNotes';

type IntegrationOverviewProps = {
  item: Integration;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function IntegrationOverview({ item, onSelect, compact }: IntegrationOverviewProps) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [draft, setDraft] = useState('');

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  return (
    <article className="integration-overview">
      <IntegrationNotes items={[item]} />
      <IntegrationGeneralFields />
      <Button size="small">Share</Button>
      <Checkbox />
      <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
      <button type="submit" onClick={handleSubmit}>Save</button>
    </article>
  );
}
