import { useState } from 'react';
import { PriorityBadge } from '../../../shared/components/PriorityBadge';
import { UserAvatar } from '../../../shared/components/UserAvatar';
import { Button } from '../../../ui/Button/Button';
import { Icon } from '../../../ui/Icon/Icon';
import { Tooltip } from '../../../ui/Tooltip/Tooltip';
import type { Order } from '../types';
import { OrderOwnerCell } from './cells/OrderOwnerCell';
import { OrderPriorityIcon } from './OrderPriorityIcon';
import { OrderRow } from './OrderRow';

type OrderTableProps = {
  items: Order[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export const OrderTable = ({ items, onSelect, loading }: OrderTableProps) => {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
  };

  if (loading) {
    return null;
  }

  return (
    <section className="order-table">
      <OrderRow item={items[0]} />
      <OrderOwnerCell value="–" />
      <OrderPriorityIcon label="Order priority icon" />
      <Button>Cancel</Button>
      <Icon />
      <Tooltip>Edit</Tooltip>
      <UserAvatar />
      <PriorityBadge />
      <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
    </section>
  );
};
