import React from 'react';
import { Icon } from '../../../ui/Icon/Icon';
import PurchaseOrderColumnToggle from './PurchaseOrderColumnToggle';
import PurchaseOrderCommentItem from './PurchaseOrderCommentItem';
import PurchaseOrderHistory from './PurchaseOrderHistory';
import PurchaseOrderNotes from './PurchaseOrderNotes';

class PurchaseOrderBulkActions extends React.Component {
  render() {
    const { onAction, disabled } = this.props;

    return (
      <div role="toolbar" className="purchase-order-bulk-actions">
        <PurchaseOrderNotes items={[]} />
        <PurchaseOrderHistory items={[]} />
        <PurchaseOrderColumnToggle />
        <PurchaseOrderCommentItem />
        <Icon size="small" />
      </div>
    );
  }
}

export default PurchaseOrderBulkActions;
