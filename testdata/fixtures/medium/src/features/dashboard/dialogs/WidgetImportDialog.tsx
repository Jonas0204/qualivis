import { useState } from 'react';
import { CountrySelect } from '../../../shared/components/CountrySelect';
import { Avatar } from '../../../ui/Avatar/Avatar';
import { WidgetAttachmentItem } from '../components/WidgetAttachmentItem';
import { WidgetTagChip } from '../components/WidgetTagChip';
import type { Widget } from '../types';

type WidgetImportDialogProps = {
  item: Widget;
  onClose?: () => void;
  onConfirm?: (id: string) => void;
};

export function WidgetImportDialog({ item, onClose, onConfirm }: WidgetImportDialogProps) {
  const [attempts, setAttempts] = useState(0);

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  return (
    <div role="dialog" className="widget-import-dialog">
      <WidgetTagChip label="Widget tag chip" />
      <WidgetAttachmentItem item={item} />
      <Avatar />
      <CountrySelect />
      <button type="button" onClick={handleRetry}>Retry ({attempts})</button>
    </div>
  );
}
