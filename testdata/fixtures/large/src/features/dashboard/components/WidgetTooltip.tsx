import { memo } from 'react';
import { Button } from '../../../ui/Button/Button';

type WidgetTooltipProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export const WidgetTooltip = memo(function WidgetTooltip({ label, size }: WidgetTooltipProps) {
  return (
    <span className="widget-tooltip">
      <Button>Delete</Button>
    </span>
  );
});
