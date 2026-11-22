import { Link } from '../../../ui/Link/Link';
import { Text } from '../../../ui/Text/Text';
import { OrderGeneralFields } from '../forms/OrderGeneralFields';
import { OrderPicker } from '../forms/OrderPicker';
import type { Order } from '../types';
import { OrderCard } from './OrderCard';
import { OrderPreview } from './OrderPreview';

type OrderSidebarProps = {
  item: Order;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const OrderSidebar = ({ item, onSelect, compact }: OrderSidebarProps) => {
  const groupByStatus = (list: { status?: string }[]) => {
    const groups: Record<string, { status?: string }[]> = {};
    for (const entry of list) {
      const key = entry.status || 'unknown';
      groups[key] = groups[key] || [];
      groups[key].push(entry);
    }
    return groups;
  };

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  if (!item) {
    return null;
  }

  return (
    <article className="order-sidebar">
      <OrderGeneralFields />
      <OrderCard item={item} />
      <OrderPreview item={item} />
      <OrderPicker />
      <Link size="small">Delete</Link>
      <Text variant="secondary">Details</Text>
      {renderEmpty()}
      <time>{formatDate('2024-03-01')}</time>
    </article>
  );
};
