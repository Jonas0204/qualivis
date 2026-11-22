import React from 'react';
import { UserAvatar } from '../../../shared/components/UserAvatar';
import { FormField } from '../../../ui/FormField/FormField';
import { StockItemQuickView } from '../../inventory/dialogs/StockItemQuickView';
import SupplierAdvancedFields from '../forms/SupplierAdvancedFields';
import SupplierHistoryItem from './SupplierHistoryItem';

class SupplierActivityPanel extends React.Component {
  constructor(props) {
    super(props);
    this.state = { open: false };
  }

  formatDate(value) {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  }

  handleOpen = () => {
    this.setState({ open: true });
  };

  handleClose = () => {
    this.setState({ open: false });
  };

  render() {
    const { items, onSelect, loading } = this.props;
    const { open } = this.state;

    if (loading) {
      return null;
    }

    return (
      <section className="supplier-activity-panel">
        <SupplierAdvancedFields />
        <SupplierHistoryItem item={items[0]} />
        <FormField size="small" />
        <UserAvatar />
        {open && <StockItemQuickView item={items[0]} onClose={this.handleClose} />}
        <time>{this.formatDate('2024-03-01')}</time>
      </section>
    );
  }
}

export default SupplierActivityPanel;
