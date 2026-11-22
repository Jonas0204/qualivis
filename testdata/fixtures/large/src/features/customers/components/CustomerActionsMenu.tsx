import { memo, useState } from 'react';
import { Icon } from '../../../ui/Icon/Icon';
import { Stack } from '../../../ui/Stack/Stack';
import { CustomerAttachmentItem } from './CustomerAttachmentItem';

type CustomerActionsMenuProps = {
  onAction?: (action: string) => void;
  disabled?: boolean;
};

export const CustomerActionsMenu = memo(function CustomerActionsMenu({ onAction, disabled }: CustomerActionsMenuProps) {
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('name');

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  return (
    <div role="toolbar" className="customer-actions-menu">
      <CustomerAttachmentItem />
      <Icon />
      <Stack />
      <strong>{formatAmount(129900)}</strong>
    </div>
  );
});
