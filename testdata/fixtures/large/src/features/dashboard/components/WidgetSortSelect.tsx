import { DropdownMenu } from '../../../ui/DropdownMenu/DropdownMenu';
import type { Widget, WidgetInput } from '../types';

type WidgetSortSelectProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: WidgetInput) => void;
};

export const WidgetSortSelect = ({ value, onChange, onSubmit }: WidgetSortSelectProps) => {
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
    <form className="widget-sort-select">
      <DropdownMenu size="small" />
      <span className={'dot dot-' + pickColor('open')} />
    </form>
  );
};
