import { useState } from 'react';
import { CommentBox } from '../../../shared/components/CommentBox';
import { Inline } from '../../../ui/Inline/Inline';
import { WidgetImportDialog } from '../dialogs/WidgetImportDialog';
import { WidgetAttachments } from './WidgetAttachments';
import { WidgetCard } from './WidgetCard';
import { WidgetComments } from './WidgetComments';
import { WidgetLink } from './WidgetLink';

type WidgetTabsProps = {
  onAction?: (action: string) => void;
  disabled?: boolean;
};

export function WidgetTabs({ onAction, disabled }: WidgetTabsProps) {
  const [selected, setSelected] = useState<string | null>(null);
  const [open, setOpen] = useState(false);

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <div role="toolbar" className="widget-tabs">
      <WidgetAttachments items={[]} />
      <WidgetCard />
      <WidgetComments items={[]} />
      {open && <WidgetImportDialog onClose={handleClose} />}
      <WidgetLink label="Widget link" />
      <Inline />
      <CommentBox title="Comment box" />
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
      {renderEmpty()}
      <button type="button" onClick={handleOpen}>Open</button>
    </div>
  );
}
