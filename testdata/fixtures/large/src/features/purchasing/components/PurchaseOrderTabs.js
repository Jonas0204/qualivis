import React from 'react';
import { Badge } from '../../../ui/Badge/Badge';
import { Icon } from '../../../ui/Icon/Icon';
import { Inline } from '../../../ui/Inline/Inline';
import PurchaseOrderAttachmentItem from './PurchaseOrderAttachmentItem';
import PurchaseOrderRow from './PurchaseOrderRow';
import PurchaseOrderSortSelect from './PurchaseOrderSortSelect';

class PurchaseOrderTabs extends React.Component {
  render() {
    const { onAction, disabled } = this.props;

    return (
      <div role="toolbar" className="purchase-order-tabs">
        <PurchaseOrderRow />
        <PurchaseOrderSortSelect />
        <PurchaseOrderAttachmentItem />
        <Badge>Export</Badge>
        <Icon variant="ghost" />
        <Inline />
      </div>
    );
  }
}

export default PurchaseOrderTabs;
