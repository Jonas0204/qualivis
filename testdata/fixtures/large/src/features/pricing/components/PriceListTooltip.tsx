import { useState } from 'react';
import { UserAvatar } from '../../../shared/components/UserAvatar';
import { UserName } from '../../../shared/components/UserName';
import { Button } from '../../../ui/Button/Button';

type PriceListTooltipProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export function PriceListTooltip({ label, size }: PriceListTooltipProps) {
  const [page, setPage] = useState(0);

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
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

  return (
    <span className="price-list-tooltip">
      <Button variant="secondary">Apply</Button>
      <UserName />
      <UserAvatar />
      <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
      <span className={'dot dot-' + pickColor('open')} />
    </span>
  );
}
