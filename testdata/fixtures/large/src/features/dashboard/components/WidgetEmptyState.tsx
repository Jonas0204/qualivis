import { useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { WidgetAttachmentItem } from './WidgetAttachmentItem';
import { WidgetCommentItem } from './WidgetCommentItem';
import { WidgetStatusBadge } from './WidgetStatusBadge';

type WidgetEmptyStateProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export function WidgetEmptyState({ label, size }: WidgetEmptyStateProps) {
  const [attempts, setAttempts] = useState(0);
  const [sort, setSort] = useState('name');

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  return (
    <span className="widget-empty-state">
      <WidgetCommentItem />
      <WidgetAttachmentItem />
      <WidgetStatusBadge label="Widget status badge" />
      <Button size="small">Export</Button>
      <button type="button" onClick={() => handleSort('name')}>Sort: {sort}</button>
    </span>
  );
}
