import { memo } from 'react';
import { KeyValueList } from '../../../ui/KeyValueList/KeyValueList';
import type { Widget } from '../types';

type WidgetAttachmentItemProps = {
  item: Widget;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const WidgetAttachmentItem = memo(function WidgetAttachmentItem({ item, onSelect, compact }: WidgetAttachmentItemProps) {
  const pickColor = (status: string) => {
    switch (status) {
      case 'open':
        return 'blue';
      case 'done':
        return 'green';
      case 'failed':
        return 'red';
      default:
        return 'gray';
    }
  };

  return (
    <article className="widget-attachment-item">
      <KeyValueList variant="ghost" />
      <span className={'dot dot-' + pickColor('open')} />
    </article>
  );
});
