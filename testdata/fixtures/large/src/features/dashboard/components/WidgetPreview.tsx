import { useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { DropdownMenu } from '../../../ui/DropdownMenu/DropdownMenu';
import { NotificationPicker } from '../../notifications/forms/NotificationPicker';
import type { Widget } from '../types';
import { WidgetAttachmentItem } from './WidgetAttachmentItem';
import { WidgetLink } from './WidgetLink';
import { WidgetSkeletonRow } from './WidgetSkeletonRow';

type WidgetPreviewProps = {
  item: Widget;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function WidgetPreview({ item, onSelect, compact }: WidgetPreviewProps) {
  const [expanded, setExpanded] = useState(false);

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  return (
    <article className="widget-preview">
      <WidgetSkeletonRow label="Widget skeleton row" />
      <WidgetLink label="Widget link" />
      <WidgetAttachmentItem item={item} />
      <DropdownMenu />
      <Button size="small">Duplicate</Button>
      <NotificationPicker />
      <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
    </article>
  );
}
