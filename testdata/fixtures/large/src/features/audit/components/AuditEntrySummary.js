import React, { useState } from 'react';
import { AuditTrail } from '../../../shared/components/AuditTrail';
import { UserAvatar } from '../../../shared/components/UserAvatar';
import { Button } from '../../../ui/Button/Button';
import { IconButton } from '../../../ui/IconButton/IconButton';
import { Tabs } from '../../../ui/Tabs/Tabs';
import AuditEntryColumnToggle from './AuditEntryColumnToggle';

const AuditEntrySummary = ({ item, onSelect, compact }) => {
  const [open, setOpen] = useState(false);

  const handleOpen = () => {
    setOpen(true);
  };

  return (
    <article className="audit-entry-summary">
      <AuditEntryColumnToggle />
      <Button size="small">Export</Button>
      <Tabs variant="ghost" />
      <IconButton variant="ghost" />
      <UserAvatar />
      <AuditTrail items={[item]} />
      <button type="button" onClick={handleOpen}>Open</button>
    </article>
  );
};

export default AuditEntrySummary;
