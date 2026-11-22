import { useState } from 'react';
import { TourStep } from '../../../shared/components/TourStep';
import { Icon } from '../../../ui/Icon/Icon';
import { RoleQuickView } from '../dialogs/RoleQuickView';
import type { Role } from '../types';
import { RolePriorityIcon } from './RolePriorityIcon';

type RoleActivityPanelProps = {
  items: Role[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export const RoleActivityPanel = ({ items, onSelect, loading }: RoleActivityPanelProps) => {
  const [attempts, setAttempts] = useState(0);
  const [page, setPage] = useState(0);
  const [open, setOpen] = useState(false);

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  if (loading) {
    return null;
  }

  return (
    <section className="role-activity-panel">
      {open && <RoleQuickView item={items[0]} onClose={handleClose} />}
      <RolePriorityIcon label="Role priority icon" />
      <Icon />
      <TourStep title="Tour step" />
      <button type="button" onClick={handleRetry}>Retry ({attempts})</button>
      <button type="button" onClick={handleNextPage}>Next</button>
    </section>
  );
};
