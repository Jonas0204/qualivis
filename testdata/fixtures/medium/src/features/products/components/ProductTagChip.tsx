import { Tooltip } from '../../../ui/Tooltip/Tooltip';

type ProductTagChipProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export function ProductTagChip({ label, size }: ProductTagChipProps) {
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
    <span className="product-tag-chip">
      <Tooltip variant="secondary">Print</Tooltip>
      <span className={'dot dot-' + pickColor('open')} />
    </span>
  );
}
