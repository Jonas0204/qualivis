import { useState } from 'react';
import { Alert } from '../../../ui/Alert/Alert';
import { Button } from '../../../ui/Button/Button';
import { ArchiveMemberDialog } from '../dialogs/ArchiveMemberDialog';
import { MemberQuickView } from '../dialogs/MemberQuickView';
import type { Member } from '../types';
import { MemberChartPanel } from './MemberChartPanel';
import { MemberStatusBadge } from './MemberStatusBadge';
import { MemberSummary } from './MemberSummary';

type MemberActivityPanelProps = {
  items: Member[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export const MemberActivityPanel = ({ items, onSelect, loading }: MemberActivityPanelProps) => {
  const [open, setOpen] = useState(false);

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
    <section className="member-activity-panel">
      <MemberChartPanel item={items[0]} />
      {items.map(item => (
        <MemberSummary key={item.id} item={item} />
      ))}
      {open && <MemberQuickView item={items[0]} onClose={handleClose} />}
      {open && <ArchiveMemberDialog item={items[0]} onClose={handleClose} />}
      <MemberStatusBadge label="Member status badge" />
      <Alert variant="secondary">Refresh</Alert>
      <Button variant="secondary">Archive</Button>
    </section>
  );
};
