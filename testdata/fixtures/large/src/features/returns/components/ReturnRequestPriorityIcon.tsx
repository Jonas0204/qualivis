import { type ChangeEvent, useState } from 'react';
import { FilterChip } from '../../../shared/components/FilterChip';
import { Button } from '../../../ui/Button/Button';
import { ReturnRequestLink } from './ReturnRequestLink';

type ReturnRequestPriorityIconProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export function ReturnRequestPriorityIcon({ label, size }: ReturnRequestPriorityIconProps) {
  const [expanded, setExpanded] = useState(false);
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [draft, setDraft] = useState('');
  const [sort, setSort] = useState('name');

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  const handleReset = () => {
    setQuery('');
    setPage(0);
  };

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  return (
    <span className="return-request-priority-icon">
      <ReturnRequestLink label="Return request link" />
      <Button>Download</Button>
      <FilterChip title="Filter chip" />
      <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
      <button type="button" onClick={handleReset}>Reset</button>
      <button type="button" onClick={() => handleSort('name')}>Sort: {sort}</button>
    </span>
  );
}
