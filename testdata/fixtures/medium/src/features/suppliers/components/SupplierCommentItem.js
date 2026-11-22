import React from 'react';
import { DateRangeFilter } from '../../../shared/components/DateRangeFilter';
import { EmailLink } from '../../../shared/components/EmailLink';
import { DropdownMenu } from '../../../ui/DropdownMenu/DropdownMenu';
import SupplierStatusBadge from './SupplierStatusBadge';

class SupplierCommentItem extends React.Component {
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

  render() {
    const { item, onSelect, compact } = this.props;

    if (!item) {
      return null;
    }

    return (
      <article className="supplier-comment-item">
        <SupplierStatusBadge label="Supplier status badge" />
        <DropdownMenu size="small" />
        <DateRangeFilter title="Date range filter" />
        <EmailLink title="Email link" />
        <strong>{this.formatAmount(129900)}</strong>
      </article>
    );
  }
}

export default SupplierCommentItem;
