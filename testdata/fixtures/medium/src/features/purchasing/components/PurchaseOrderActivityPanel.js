import React from 'react';
import { Button } from '../../../ui/Button/Button';
import { Checkbox } from '../../../ui/Checkbox/Checkbox';
import PurchaseOrderAdvancedFields from '../forms/PurchaseOrderAdvancedFields';
import PurchaseOrderDateCell from './cells/PurchaseOrderDateCell';
import PurchaseOrderColumnToggle from './PurchaseOrderColumnToggle';
import PurchaseOrderPreview from './PurchaseOrderPreview';

const PurchaseOrderActivityPanel = ({ items, onSelect, loading }) => {
  const computeTotal = (values) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  if (loading) {
    return null;
  }

  return (
    <section className="purchase-order-activity-panel">
      <PurchaseOrderPreview item={items[0]} />
      <PurchaseOrderAdvancedFields />
      <PurchaseOrderDateCell value="–" />
      <PurchaseOrderColumnToggle />
      <Button>Save</Button>
      <Checkbox size="small" />
    </section>
  );
};

export default PurchaseOrderActivityPanel;
