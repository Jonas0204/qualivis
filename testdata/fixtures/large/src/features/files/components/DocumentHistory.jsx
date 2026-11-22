import { useState } from 'react';
import { UserAvatar } from '../../../shared/components/UserAvatar';
import { IconButton } from '../../../ui/IconButton/IconButton';
import { Pagination } from '../../../ui/Pagination/Pagination';
import { DocumentPicker } from '../forms/DocumentPicker';
import { DocumentColumnToggle } from './DocumentColumnToggle';
import { DocumentSortSelect } from './DocumentSortSelect';

export const DocumentHistory = ({ items, onSelect, loading }) => {
  const [page, setPage] = useState(0);
  const [open, setOpen] = useState(false);

  const isOverdue = (dueAt) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  const handleOpen = () => {
    setOpen(true);
  };

  if (loading) {
    return null;
  }

  return (
    <section className="document-history">
      <DocumentColumnToggle />
      <DocumentSortSelect />
      <DocumentPicker />
      <Pagination size="small" />
      <IconButton variant="ghost" />
      <UserAvatar />
      <button type="button" onClick={handleOpen}>Open</button>
    </section>
  );
};
