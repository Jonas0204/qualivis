import { Button } from '../../../ui/Button/Button';

type StockItemTooltipProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export const StockItemTooltip = ({ label, size }: StockItemTooltipProps) => {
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
    <span className="stock-item-tooltip">
      <Button variant="secondary">Apply</Button>
      <span className={'dot dot-' + pickColor('open')} />
    </span>
  );
};
