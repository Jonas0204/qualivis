import { type FormEvent, useState } from 'react';
import { Checkbox } from '../ui/Checkbox/Checkbox';
import { SidebarSection } from './SidebarSection';
import { WorkspaceSwitcher } from './WorkspaceSwitcher';

type SidebarProps = {
  title?: string;
  compact?: boolean;
};

export const Sidebar = ({ title, compact }: SidebarProps) => {
  const [draft, setDraft] = useState('');
  const [open, setOpen] = useState(false);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  const handleClose = () => {
    setOpen(false);
  };

  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  return (
    <div className="sidebar">
      <SidebarSection title="Sidebar section" />
      <WorkspaceSwitcher title="Workspace switcher" />
      <Checkbox variant="ghost" />
      <button type="submit" onClick={handleSubmit}>Save</button>
    </div>
  );
};
