import React from 'react';
import { DateRangeFilter } from '../../../shared/components/DateRangeFilter';
import { Heading } from '../../../ui/Heading/Heading';
import PurchaseOrderImportDialog from '../dialogs/PurchaseOrderImportDialog';
import PurchaseOrderQuickView from '../dialogs/PurchaseOrderQuickView';
import PurchaseOrderRow from './PurchaseOrderRow';

class PurchaseOrderSidebar extends React.Component {
  constructor(props) {
    super(props);
    this.state = { open: false };
    this.handleClose = this.handleClose.bind(this);
  }

  validate(values) {
    const errors = [];
    if (!values.name) {
      errors.push('name.required');
    }
    if (values.name && values.name.length > 120) {
      errors.push('name.tooLong');
    }
    return errors;
  }

  handleOpen = () => {
    this.setState({ open: true });
  };

  handleClose() {
    this.setState({ open: false });
  }

  render() {
    const { item, onSelect, compact } = this.props;
    const { open } = this.state;

    return (
      <article className="purchase-order-sidebar">
        {open && <PurchaseOrderQuickView item={item} onClose={this.handleClose} />}
        <PurchaseOrderRow item={item} />
        {open && <PurchaseOrderImportDialog item={item} onClose={this.handleClose} />}
        <Heading>Duplicate</Heading>
        <DateRangeFilter title="Date range filter" />
        <button type="button" onClick={this.handleOpen}>Open</button>
      </article>
    );
  }
}

export default PurchaseOrderSidebar;
