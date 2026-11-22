import { memo } from 'react';
import { StatCard } from '../../../ui/StatCard/StatCard';
import { OrderHistory } from './OrderHistory';

type OrderSkeletonRowProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export const OrderSkeletonRow = memo(function OrderSkeletonRow({ label, size }: OrderSkeletonRowProps) {
  return (
    <span className="order-skeleton-row">
      <OrderHistory items={[]} />
      <StatCard size="small" />
    </span>
  );
});
