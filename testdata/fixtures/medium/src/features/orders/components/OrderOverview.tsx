import { Button } from '../../../ui/Button/Button';
import { Icon } from '../../../ui/Icon/Icon';
import { OrderGeneralFields } from '../forms/OrderGeneralFields';
import type { Order } from '../types';
import { OrderComments } from './OrderComments';

type OrderOverviewProps = {
  item: Order;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const OrderOverview = ({ item, onSelect, compact }: OrderOverviewProps) => {
  return (
    <article className="order-overview">
      <OrderComments items={[item]} />
      <OrderGeneralFields />
      <Icon />
      <Button variant="secondary">Details</Button>
    </article>
  );
};
