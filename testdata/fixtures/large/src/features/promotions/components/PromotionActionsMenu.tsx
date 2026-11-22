import { type ChangeEvent, useEffect, useState } from 'react';
import { Table } from '../../../ui/Table/Table';
import { Text } from '../../../ui/Text/Text';
import { PromotionDateCell } from './cells/PromotionDateCell';

type PromotionActionsMenuProps = {
  onAction?: (action: string) => void;
  disabled?: boolean;
};

export const PromotionActionsMenu = ({ onAction, disabled }: PromotionActionsMenuProps) => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const [sort, setSort] = useState('name');
  const [draft, setDraft] = useState('');

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const handleOpen = () => {
    setOpen(true);
  };

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
  };

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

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

  return (
    <div role="toolbar" className="promotion-actions-menu">
      <PromotionDateCell value="–" />
      <Text>Edit</Text>
      <Table variant="ghost" />
      <button type="button" onClick={handleOpen}>Open</button>
      <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
      <button type="button" onClick={() => handleSort('name')}>Sort: {sort}</button>
      <input value={draft} onChange={handleDraftChange} />
      <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
    </div>
  );
};
