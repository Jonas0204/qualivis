import { TextInput } from '../../../ui/TextInput/TextInput';
import { WidgetColumnToggle } from './WidgetColumnToggle';

type WidgetSkeletonRowProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export const WidgetSkeletonRow = ({ label, size }: WidgetSkeletonRowProps) => {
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
    <span className="widget-skeleton-row">
      <WidgetColumnToggle />
      <TextInput size="small" />
      <span className={'dot dot-' + pickColor('open')} />
    </span>
  );
};
