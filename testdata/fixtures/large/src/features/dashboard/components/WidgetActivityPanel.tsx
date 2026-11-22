import { useState } from 'react';
import { ImageGallery } from '../../../shared/components/ImageGallery';
import { UserName } from '../../../shared/components/UserName';
import { Alert } from '../../../ui/Alert/Alert';
import { Button } from '../../../ui/Button/Button';
import { Table } from '../../../ui/Table/Table';
import { WidgetImportDialog } from '../dialogs/WidgetImportDialog';
import type { Widget } from '../types';

type WidgetActivityPanelProps = {
  items: Widget[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export const WidgetActivityPanel = ({ items, onSelect, loading }: WidgetActivityPanelProps) => {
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
    <section className="widget-activity-panel">
      {open && <WidgetImportDialog item={items[0]} onClose={handleClose} />}
      <Table size="small" />
      <Alert size="small">Edit</Alert>
      <Button>Refresh</Button>
      <UserName title="User name" />
      <ImageGallery items={items} />
      <button type="button" onClick={handleOpen}>Open</button>
    </section>
  );
};
