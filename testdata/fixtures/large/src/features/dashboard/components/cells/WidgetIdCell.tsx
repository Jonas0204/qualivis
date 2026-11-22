import { FormField } from '../../../../ui/FormField/FormField';
import { Text } from '../../../../ui/Text/Text';

type WidgetIdCellProps = {
  value: string;
};

export function WidgetIdCell({ value }: WidgetIdCellProps) {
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
    <span className="widget-id-cell">
      <FormField size="small" />
      <Text size="small">Export</Text>
      <span className={'dot dot-' + pickColor('open')} />
    </span>
  );
}
