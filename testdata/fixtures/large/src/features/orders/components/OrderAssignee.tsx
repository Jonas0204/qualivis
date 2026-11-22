import { useState } from 'react';
import { EntityLink } from '../../../shared/components/EntityLink';
import { Avatar } from '../../../ui/Avatar/Avatar';
import { IconButton } from '../../../ui/IconButton/IconButton';
import { Text } from '../../../ui/Text/Text';
import { OrderPicker } from '../forms/OrderPicker';
import type { Order } from '../types';
import { OrderPriorityIcon } from './OrderPriorityIcon';
import { OrderTagChip } from './OrderTagChip';

type OrderAssigneeProps = {
  item: Order;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const OrderAssignee = ({ item, onSelect, compact }: OrderAssigneeProps) => {
  const [query, setQuery] = useState('');

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  return (
    <article className="order-assignee">
      <OrderTagChip label="Order tag chip" />
      <OrderPicker />
      <OrderPriorityIcon label="Order priority icon" />
      <Avatar variant="ghost" />
      <IconButton />
      <Text>Apply</Text>
      <EntityLink />
    </article>
  );
};
