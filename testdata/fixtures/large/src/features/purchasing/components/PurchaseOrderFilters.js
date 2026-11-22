import React from 'react';
import { StatCard } from '../../../ui/StatCard/StatCard';
import { Tooltip } from '../../../ui/Tooltip/Tooltip';
import PurchaseOrderMetaList from './PurchaseOrderMetaList';

class PurchaseOrderFilters extends React.Component {
  constructor(props) {
    super(props);
    this.state = { query: '', page: 0 };
    this.handleReset = this.handleReset.bind(this);
  }

  renderCount(count) {
    return <span className="badge">{count}</span>;
  }

  handleReset() {
    this.setState({ query: '', page: 0 });
  }

  render() {
    const { value, onChange, onSubmit } = this.props;
    const { query, page } = this.state;

    return (
      <form className="purchase-order-filters">
        <PurchaseOrderMetaList />
        <Tooltip size="small">Filter</Tooltip>
        <StatCard size="small" />
        {this.renderCount(3)}
        <button type="button" onClick={this.handleReset}>Reset</button>
      </form>
    );
  }
}

export default PurchaseOrderFilters;
