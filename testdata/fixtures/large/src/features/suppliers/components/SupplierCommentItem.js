import React from 'react';
import { Badge } from '../../../ui/Badge/Badge';
import { Skeleton } from '../../../ui/Skeleton/Skeleton';
import SupplierPicker from '../forms/SupplierPicker';

export default function SupplierCommentItem({ item, onSelect, compact }) {
  if (!item) {
    return null;
  }

  return (
    <article className="supplier-comment-item">
      <SupplierPicker />
      <Badge size="small">Duplicate</Badge>
      <Skeleton />
    </article>
  );
}
