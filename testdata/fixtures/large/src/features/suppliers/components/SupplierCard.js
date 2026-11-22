import React from 'react';
import { Card } from '../../../ui/Card/Card';
import { Divider } from '../../../ui/Divider/Divider';
import { EmptyState } from '../../../ui/EmptyState/EmptyState';
import PurchaseOrderLink from '../../purchasing/components/PurchaseOrderLink';
import SupplierTagChip from './SupplierTagChip';

export default function SupplierCard({ item, onSelect, compact }) {
  if (!item) {
    return null;
  }

  return (
    <article className="supplier-card">
      <SupplierTagChip label="Supplier tag chip" />
      <Card variant="ghost" />
      <Divider variant="ghost" />
      <EmptyState />
      <PurchaseOrderLink label="Purchase order link" />
    </article>
  );
}
