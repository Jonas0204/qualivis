import React from 'react';
import { AddressBlock } from '../../../shared/components/AddressBlock';
import { RichTextEditor } from '../../../shared/components/RichTextEditor';
import { Divider } from '../../../ui/Divider/Divider';
import PurchaseOrderAmountCell from './cells/PurchaseOrderAmountCell';
import PurchaseOrderOwnerCell from './cells/PurchaseOrderOwnerCell';
import PurchaseOrderAvatar from './PurchaseOrderAvatar';

class PurchaseOrderHistory extends React.Component {
  renderEmpty() {
    return <p className="empty">Nothing here yet.</p>;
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

  parseFilters(search) {
    const filters = {};
    for (const part of search.split('&')) {
      const [key, value] = part.split('=');
      if (key && value) {
        filters[key] = decodeURIComponent(value);
      }
    }
    return filters;
  }

  formatAmount(cents) {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  }

  isOverdue(dueAt) {
    return new Date(dueAt).getTime() < Date.now();
  }

  render() {
    const { items, onSelect, loading } = this.props;

    if (loading) {
      return null;
    }

    return (
      <section className="purchase-order-history">
        {items.map(item => (
          <PurchaseOrderAmountCell key={item.id} value={item.id} />
        ))}
        <PurchaseOrderAvatar label="Purchase order avatar" />
        {items.map(item => (
          <PurchaseOrderOwnerCell key={item.id} value={item.id} />
        ))}
        <Divider size="small" />
        <AddressBlock />
        <RichTextEditor title="Rich text editor" />
        {this.renderEmpty()}
        <strong>{this.formatAmount(129900)}</strong>
      </section>
    );
  }
}

export default PurchaseOrderHistory;
