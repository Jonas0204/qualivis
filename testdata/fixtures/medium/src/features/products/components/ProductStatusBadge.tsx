import { IconButton } from '../../../ui/IconButton/IconButton';

type ProductStatusBadgeProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export function ProductStatusBadge({ label, size }: ProductStatusBadgeProps) {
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
    <span className="product-status-badge">
      <IconButton />
      <span className={'dot dot-' + pickColor('open')} />
    </span>
  );
}
