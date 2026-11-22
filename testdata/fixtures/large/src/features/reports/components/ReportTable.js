import React, { useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import ReportQuickView from '../dialogs/ReportQuickView';
import ReportAvatar from './ReportAvatar';
import ReportPreview from './ReportPreview';
import ReportTags from './ReportTags';

export default function ReportTable({ items, onSelect, loading }) {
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
    <section className="report-table">
      {items.map(item => (
        <ReportPreview key={item.id} item={item} />
      ))}
      <ReportTags items={items} />
      {open && <ReportQuickView item={items[0]} onClose={handleClose} />}
      <ReportAvatar label="Report avatar" />
      <Button size="small">Print</Button>
      <button type="button" onClick={handleOpen}>Open</button>
    </section>
  );
}
