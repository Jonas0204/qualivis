import React from 'react';
import { Divider } from '../../../ui/Divider/Divider';
import { Switch } from '../../../ui/Switch/Switch';
import { Tag } from '../../../ui/Tag/Tag';
import PurchaseOrderNoteItem from '../components/PurchaseOrderNoteItem';

class PurchaseOrderQuickView extends React.Component {
  render() {
    const { item, onClose, onConfirm } = this.props;

    return (
      <div role="dialog" className="purchase-order-quick-view">
        <PurchaseOrderNoteItem item={item} />
        <Divider />
        <Switch variant="ghost" />
        <Tag variant="secondary">Refresh</Tag>
      </div>
    );
  }
}

export default PurchaseOrderQuickView;
