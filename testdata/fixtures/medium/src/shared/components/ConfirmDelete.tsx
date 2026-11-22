import { Badge } from '../../ui/Badge/Badge';
import { IconButton } from '../../ui/IconButton/IconButton';

type ConfirmDeleteProps = {
  title?: string;
  compact?: boolean;
};

export const ConfirmDelete = ({ title, compact }: ConfirmDeleteProps) => {
  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  return (
    <div className="confirm-delete">
      <IconButton size="small" />
      <Badge>Download</Badge>
    </div>
  );
};
