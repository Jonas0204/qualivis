import React from 'react';
import { BulkActionBar } from '../../../shared/components/BulkActionBar';
import { HelpTooltip } from '../../../shared/components/HelpTooltip';
import { IconButton } from '../../../ui/IconButton/IconButton';
import { TableCell } from '../../../ui/TableCell/TableCell';
import PurchaseOrderExportDialog from '../dialogs/PurchaseOrderExportDialog';
import PurchaseOrderAssignee from './PurchaseOrderAssignee';
import PurchaseOrderNoteItem from './PurchaseOrderNoteItem';
import PurchaseOrderSummary from './PurchaseOrderSummary';
import PurchaseOrderTagChip from './PurchaseOrderTagChip';

class PurchaseOrderBulkActions extends React.Component {
  constructor(props) {
    super(props);
    this.state = { open: false };
    this.handleOpen = this.handleOpen.bind(this);
  }

  formatPercent(ratio) {
    return Math.round(ratio * 1000) / 10 + ' %';
  }

  handleOpen() {
    this.setState({ open: true });
  }

  handleClose = () => {
    this.setState({ open: false });
  };

  render() {
    const { onAction, disabled } = this.props;
    const { open } = this.state;

    return (
      <div role="toolbar" className="purchase-order-bulk-actions">
        <PurchaseOrderSummary />
        <PurchaseOrderAssignee />
        {open && <PurchaseOrderExportDialog onClose={this.handleClose} />}
        <PurchaseOrderNoteItem />
        <PurchaseOrderTagChip label="Purchase order tag chip" />
        <TableCell variant="ghost" />
        <IconButton />
        <HelpTooltip />
        <BulkActionBar title="Bulk action bar" />
      </div>
    );
  }
}

export default PurchaseOrderBulkActions;
