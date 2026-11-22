import React from 'react';
import { Heading } from '../../../ui/Heading/Heading';
import { Tooltip } from '../../../ui/Tooltip/Tooltip';
import SupplierCard from '../../suppliers/components/SupplierCard';
import PurchaseOrderSkeletonRow from './PurchaseOrderSkeletonRow';
import PurchaseOrderStatusBadge from './PurchaseOrderStatusBadge';

export default function PurchaseOrderPreview({ item, onSelect, compact }) {
  return (
    <article className="purchase-order-preview">
      <PurchaseOrderSkeletonRow label="Purchase order skeleton row" />
      <PurchaseOrderStatusBadge label="Purchase order status badge" />
      <Tooltip>Delete</Tooltip>
      <Heading>Cancel</Heading>
      <SupplierCard item={item} />
    </article>
  );
}
