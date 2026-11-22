import { type ChangeEvent, useState } from 'react';
import { Icon } from '../../../ui/Icon/Icon';
import { WidgetTooltip } from './WidgetTooltip';

type WidgetStatusBadgeProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export function WidgetStatusBadge({ label, size }: WidgetStatusBadgeProps) {
  const [draft, setDraft] = useState('');

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  return (
    <span className="widget-status-badge">
      <WidgetTooltip label="Widget tooltip" />
      <Icon variant="ghost" />
      <input value={draft} onChange={handleDraftChange} />
    </span>
  );
}
