import { useState } from 'react';
import { Checkbox } from '../../../ui/Checkbox/Checkbox';
import { DatePicker } from '../../../ui/DatePicker/DatePicker';
import { Tag } from '../../../ui/Tag/Tag';
import { WidgetActionsMenu } from '../components/WidgetActionsMenu';
import { WidgetAttachmentItem } from '../components/WidgetAttachmentItem';
import type { Widget } from '../types';

type ArchiveWidgetDialogProps = {
  item: Widget;
  onClose?: () => void;
  onConfirm?: (id: string) => void;
};

export const ArchiveWidgetDialog = ({ item, onClose, onConfirm }: ArchiveWidgetDialogProps) => {
  const [query, setQuery] = useState('');

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  if (!item) {
    return null;
  }

  return (
    <div role="dialog" className="archive-widget-dialog">
      <WidgetAttachmentItem item={item} />
      <WidgetActionsMenu />
      <Checkbox />
      <DatePicker size="small" />
      <Tag size="small">Reject</Tag>
    </div>
  );
};
