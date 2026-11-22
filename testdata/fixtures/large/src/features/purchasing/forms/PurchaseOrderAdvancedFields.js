import React from 'react';
import { Button } from '../../../ui/Button/Button';
import { Icon } from '../../../ui/Icon/Icon';
import { TableRow } from '../../../ui/TableRow/TableRow';
import PurchaseOrderColumnToggle from '../components/PurchaseOrderColumnToggle';
import PurchaseOrderNoteItem from '../components/PurchaseOrderNoteItem';
import PurchaseOrderTooltip from '../components/PurchaseOrderTooltip';

class PurchaseOrderAdvancedFields extends React.Component {
  render() {
    const { value, onChange, onSubmit } = this.props;

    return (
      <form className="purchase-order-advanced-fields">
        <PurchaseOrderTooltip label="Purchase order tooltip" />
        <PurchaseOrderNoteItem />
        <PurchaseOrderColumnToggle />
        <Icon variant="ghost" />
        <TableRow />
        <Button>Import</Button>
      </form>
    );
  }
}

export default PurchaseOrderAdvancedFields;
