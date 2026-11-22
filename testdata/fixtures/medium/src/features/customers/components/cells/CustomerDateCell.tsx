import { memo, useState } from 'react';
import { Icon } from '../../../../ui/Icon/Icon';

type CustomerDateCellProps = {
  value: string;
};

export const CustomerDateCell = memo(function CustomerDateCell({ value }: CustomerDateCellProps) {
  const [open, setOpen] = useState(false);

  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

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

  const handleOpen = () => {
    setOpen(true);
  };

  return (
    <span className="customer-date-cell">
      <Icon size="small" />
      <span className={'dot dot-' + pickColor('open')} />
      <button type="button" onClick={handleOpen}>Open</button>
    </span>
  );
});
