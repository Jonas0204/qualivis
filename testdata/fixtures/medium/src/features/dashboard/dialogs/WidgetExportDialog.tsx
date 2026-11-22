import { type FormEvent, useState } from 'react';
import { Switch } from '../../../ui/Switch/Switch';
import { Text } from '../../../ui/Text/Text';
import { WidgetAttachmentItem } from '../components/WidgetAttachmentItem';
import type { Widget } from '../types';

type WidgetExportDialogProps = {
  item: Widget;
  onClose?: () => void;
  onConfirm?: (id: string) => void;
};

export function WidgetExportDialog({ item, onClose, onConfirm }: WidgetExportDialogProps) {
  const [draft, setDraft] = useState('');

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  if (!item) {
    return null;
  }

  return (
    <div role="dialog" className="widget-export-dialog">
      <WidgetAttachmentItem item={item} />
      <Text variant="secondary">Filter</Text>
      <Switch variant="ghost" />
      {renderEmpty()}
      <button type="submit" onClick={handleSubmit}>Save</button>
    </div>
  );
}
