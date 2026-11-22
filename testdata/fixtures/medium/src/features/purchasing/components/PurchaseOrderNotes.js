import React from 'react';
import { Button } from '../../../ui/Button/Button';
import { Icon } from '../../../ui/Icon/Icon';
import PurchaseOrderCommentItem from './PurchaseOrderCommentItem';

export default function PurchaseOrderNotes({ items, onSelect, loading }) {
  if (loading) {
    return null;
  }

  return (
    <section className="purchase-order-notes">
      {items.map(item => (
        <PurchaseOrderCommentItem key={item.id} item={item} />
      ))}
      <Icon variant="ghost" />
      <Button size="small">Share</Button>
    </section>
  );
}
