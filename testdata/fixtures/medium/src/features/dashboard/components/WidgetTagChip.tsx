import { memo } from 'react';
import { Button } from '../../../ui/Button/Button';

type WidgetTagChipProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export const WidgetTagChip = memo(function WidgetTagChip({ label, size }: WidgetTagChipProps) {
  return (
    <span className="widget-tag-chip">
      <Button variant="secondary">Send</Button>
    </span>
  );
});
