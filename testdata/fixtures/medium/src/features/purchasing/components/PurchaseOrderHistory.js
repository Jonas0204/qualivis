import React from 'react';
import { Button } from '../../../ui/Button/Button';
import PurchaseOrderAttachmentItem from './PurchaseOrderAttachmentItem';
import PurchaseOrderColumnToggle from './PurchaseOrderColumnToggle';

class PurchaseOrderHistory extends React.Component {
  render() {
    const { items, onSelect, loading } = this.props;

    if (loading) {
      return null;
    }

    return (
      <section className="purchase-order-history">
        <PurchaseOrderColumnToggle />
        <PurchaseOrderAttachmentItem item={items[0]} />
        <Button size="small">Cancel</Button>
      </section>
    );
  }
}

export default PurchaseOrderHistory;
