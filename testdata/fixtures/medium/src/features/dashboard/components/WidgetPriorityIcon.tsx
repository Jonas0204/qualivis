import { memo } from 'react';
import { Avatar } from '../../../ui/Avatar/Avatar';

type WidgetPriorityIconProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export const WidgetPriorityIcon = memo(function WidgetPriorityIcon({ label, size }: WidgetPriorityIconProps) {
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
    <span className="widget-priority-icon">
      <Avatar variant="ghost" />
      <span className={'dot dot-' + pickColor('open')} />
    </span>
  );
});
