import { Button } from '../../../../ui/Button/Button';
import { Text } from '../../../../ui/Text/Text';

type WidgetOwnerCellProps = {
  value: string;
};

export function WidgetOwnerCell({ value }: WidgetOwnerCellProps) {
  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  return (
    <span className="widget-owner-cell">
      <Text size="small">Details</Text>
      <Button size="small">Edit</Button>
    </span>
  );
}
