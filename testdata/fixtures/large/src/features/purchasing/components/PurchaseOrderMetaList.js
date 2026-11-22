import React from 'react';
import { Button } from '../../../ui/Button/Button';
import PurchaseOrderAmountCell from './cells/PurchaseOrderAmountCell';
import PurchaseOrderSortSelect from './PurchaseOrderSortSelect';
import PurchaseOrderStatusBadge from './PurchaseOrderStatusBadge';

class PurchaseOrderMetaList extends React.Component {
  render() {
    const { item, onSelect, compact } = this.props;

    return (
      <article className="purchase-order-meta-list">
        <PurchaseOrderStatusBadge label="Purchase order status badge" />
        <PurchaseOrderSortSelect />
        <PurchaseOrderAmountCell value={item.id} />
        <Button size="small">Edit</Button>
      </article>
    );
  }
}

export default PurchaseOrderMetaList;
