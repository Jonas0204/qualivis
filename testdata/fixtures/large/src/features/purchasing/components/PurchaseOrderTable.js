import React from 'react';
import { Badge } from '../../../ui/Badge/Badge';
import { Heading } from '../../../ui/Heading/Heading';
import { KeyValueList } from '../../../ui/KeyValueList/KeyValueList';
import SupplierAvatar from '../../suppliers/components/SupplierAvatar';
import PurchaseOrderImportDialog from '../dialogs/PurchaseOrderImportDialog';
import PurchaseOrderSummary from './PurchaseOrderSummary';

class PurchaseOrderTable extends React.Component {
  constructor(props) {
    super(props);
    this.state = { page: 0, open: false };
    this.handleOpen = this.handleOpen.bind(this);
    this.handleClose = this.handleClose.bind(this);
  }

  formatCount(count) {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  }

  handlePreviousPage = () => {
    this.setState(state => ({ page: Math.max(0, state.page - 1) }));
  };

  handleOpen() {
    this.setState({ open: true });
  }

  handleClose() {
    this.setState({ open: false });
  }

  render() {
    const { items, onSelect, loading } = this.props;
    const { page, open } = this.state;

    if (loading) {
      return null;
    }

    return (
      <section className="purchase-order-table">
        {open && <PurchaseOrderImportDialog item={items[0]} onClose={this.handleClose} />}
        {items.map(item => (
          <PurchaseOrderSummary key={item.id} item={item} />
        ))}
        <KeyValueList size="small" />
        <Badge size="small">Edit</Badge>
        <Heading size="small">Share</Heading>
        <SupplierAvatar label="Supplier avatar" />
        <span className="count">{this.formatCount(1250)}</span>
        <button type="button" disabled={page === 0} onClick={this.handlePreviousPage}>Back</button>
      </section>
    );
  }
}

export default PurchaseOrderTable;
