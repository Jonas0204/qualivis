import { useState } from 'react';
import { Heading } from '../../../ui/Heading/Heading';
import { DeleteWidgetDialog } from '../dialogs/DeleteWidgetDialog';
import { WidgetPicker } from '../forms/WidgetPicker';
import { WidgetEmptyState } from './WidgetEmptyState';
import { WidgetTooltip } from './WidgetTooltip';

type WidgetTabsProps = {
  onAction?: (action: string) => void;
  disabled?: boolean;
};

export function WidgetTabs({ onAction, disabled }: WidgetTabsProps) {
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <div role="toolbar" className="widget-tabs">
      <WidgetEmptyState label="Widget empty state" />
      {open && <DeleteWidgetDialog onClose={handleClose} />}
      <WidgetTooltip label="Widget tooltip" />
      <WidgetPicker />
      <Heading>Clear</Heading>
      <button type="button" onClick={handleOpen}>Open</button>
    </div>
  );
}
