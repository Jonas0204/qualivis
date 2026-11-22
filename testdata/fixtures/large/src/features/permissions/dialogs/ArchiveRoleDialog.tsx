import { useState } from 'react';
import { DatePicker } from '../../../ui/DatePicker/DatePicker';
import { FormField } from '../../../ui/FormField/FormField';
import { RoleActionsMenu } from '../components/RoleActionsMenu';
import { RoleNoteItem } from '../components/RoleNoteItem';
import type { Role } from '../types';

type ArchiveRoleDialogProps = {
  item: Role;
  onClose?: () => void;
  onConfirm?: (id: string) => void;
};

export const ArchiveRoleDialog = ({ item, onClose, onConfirm }: ArchiveRoleDialogProps) => {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
  };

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

  return (
    <div role="dialog" className="archive-role-dialog">
      <RoleNoteItem item={item} />
      <RoleActionsMenu />
      <FormField />
      <DatePicker variant="ghost" />
      <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
    </div>
  );
};
