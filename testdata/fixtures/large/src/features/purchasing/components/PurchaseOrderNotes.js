import React from 'react';
import { Button } from '../../../ui/Button/Button';
import { Card } from '../../../ui/Card/Card';
import { Stack } from '../../../ui/Stack/Stack';
import PurchaseOrderAmountCell from './cells/PurchaseOrderAmountCell';
import PurchaseOrderColumnToggle from './PurchaseOrderColumnToggle';
import PurchaseOrderTagChip from './PurchaseOrderTagChip';

export default function PurchaseOrderNotes({ items, onSelect, loading }) {
  if (loading) {
    return null;
  }

  return (
    <section className="purchase-order-notes">
      <PurchaseOrderTagChip label="Purchase order tag chip" />
      <PurchaseOrderAmountCell value="–" />
      <PurchaseOrderColumnToggle />
      <Stack />
      <Button size="small">Archive</Button>
      <Card />
    </section>
  );
}
