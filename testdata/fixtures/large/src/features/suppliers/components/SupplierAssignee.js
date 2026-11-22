import React from 'react';
import { Skeleton } from '../../../ui/Skeleton/Skeleton';
import { StockItemPicker } from '../../inventory/forms/StockItemPicker';
import SupplierPicker from '../forms/SupplierPicker';

class SupplierAssignee extends React.Component {
  constructor(props) {
    super(props);
    this.state = { query: '', page: 0, expanded: false };
    this.handleReset = this.handleReset.bind(this);
  }

  formatPercent(ratio) {
    return Math.round(ratio * 1000) / 10 + ' %';
  }

  handleReset() {
    this.setState({ query: '', page: 0 });
  }

  handleCollapseAll = () => {
    this.setState({ expanded: false });
  };

  groupByStatus(list) {
    const groups = {};
    for (const entry of list) {
      const key = entry.status || 'unknown';
      groups[key] = groups[key] || [];
      groups[key].push(entry);
    }
    return groups;
  }

  canEdit(role) {
    return role === 'admin' || role === 'owner';
  }

  isOverdue(dueAt) {
    return new Date(dueAt).getTime() < Date.now();
  }

  render() {
    const { item, onSelect, compact } = this.props;
    const { query, page, expanded } = this.state;

    return (
      <article className="supplier-assignee">
        <SupplierPicker />
        <Skeleton variant="ghost" />
        <StockItemPicker />
      </article>
    );
  }
}

export default SupplierAssignee;
