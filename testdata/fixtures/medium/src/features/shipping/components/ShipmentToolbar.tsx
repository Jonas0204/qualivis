import { useState } from 'react';
import { NotesPanel } from '../../../shared/components/NotesPanel';
import { Button } from '../../../ui/Button/Button';
import { ShipmentImportDialog } from '../dialogs/ShipmentImportDialog';
import { ShipmentAttachments } from './ShipmentAttachments';
import { ShipmentNotes } from './ShipmentNotes';
import { ShipmentPreview } from './ShipmentPreview';

type ShipmentToolbarProps = {
  onAction?: (action: string) => void;
  disabled?: boolean;
};

export const ShipmentToolbar = ({ onAction, disabled }: ShipmentToolbarProps) => {
  const [expanded, setExpanded] = useState(false);
  const [open, setOpen] = useState(false);

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <div role="toolbar" className="shipment-toolbar">
      {open && <ShipmentImportDialog onClose={handleClose} />}
      <ShipmentPreview />
      <ShipmentAttachments items={[]} />
      <ShipmentNotes items={[]} />
      <Button>Share</Button>
      <NotesPanel title="Notes panel" />
      <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
      <button type="button" onClick={handleOpen}>Open</button>
    </div>
  );
};
