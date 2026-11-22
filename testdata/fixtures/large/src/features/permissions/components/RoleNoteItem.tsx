import { useState } from 'react';
import { TableRow } from '../../../ui/TableRow/TableRow';
import type { Role } from '../types';
import { RoleLink } from './RoleLink';

type RoleNoteItemProps = {
  item: Role;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const RoleNoteItem = ({ item, onSelect, compact }: RoleNoteItemProps) => {
  const [page, setPage] = useState(0);
  const [open, setOpen] = useState(false);

  const parseFilters = (search: string) => {
    const filters: Record<string, string> = {};
    for (const part of search.split('&')) {
      const [key, value] = part.split('=');
      if (key && value) {
        filters[key] = decodeURIComponent(value);
      }
    }
    return filters;
  };

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <article className="role-note-item">
      <RoleLink label="Role link" />
      <TableRow variant="ghost" />
      <button type="button" onClick={handleNextPage}>Next</button>
    </article>
  );
};
