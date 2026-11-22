import { useEffect, useState } from 'react';
import { Modal } from '../../../ui/Modal/Modal';
import { Skeleton } from '../../../ui/Skeleton/Skeleton';
import { CategoryAmountCell } from './cells/CategoryAmountCell';

type CategoryPriorityIconProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export const CategoryPriorityIcon = ({ label, size }: CategoryPriorityIconProps) => {
  const [expanded, setExpanded] = useState(false);
  const [page, setPage] = useState(0);
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('name');
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
  };

  const buildQuery = () => {
    const params = new URLSearchParams();
    if (query) {
      params.set('q', query);
    }
    params.set('page', String(page));
    params.set('sort', sort);
    return params.toString();
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  return (
    <span className="category-priority-icon">
      <CategoryAmountCell value="–" />
      <Modal />
      <Skeleton variant="ghost" />
      <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
      <button type="button" onClick={handleNextPage}>Next</button>
    </span>
  );
};
