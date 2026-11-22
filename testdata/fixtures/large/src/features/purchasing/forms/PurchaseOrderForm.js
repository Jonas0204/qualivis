import React from 'react';
import { SyncStatus } from '../../../shared/components/SyncStatus';
import { Button } from '../../../ui/Button/Button';
import PurchaseOrderCard from '../components/PurchaseOrderCard';
import PurchaseOrderNotes from '../components/PurchaseOrderNotes';
import PurchaseOrderSummary from '../components/PurchaseOrderSummary';
import PurchaseOrderTooltip from '../components/PurchaseOrderTooltip';

export default function PurchaseOrderForm({ value, onChange, onSubmit }) {
  return (
    <form className="purchase-order-form">
      <PurchaseOrderSummary />
      <PurchaseOrderCard />
      <PurchaseOrderNotes items={[]} />
      <PurchaseOrderTooltip label="Purchase order tooltip" />
      <Button>Apply</Button>
      <SyncStatus title="Sync status" />
    </form>
  );
}
