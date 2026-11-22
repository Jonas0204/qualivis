import React from 'react';
import { Button } from '../../../ui/Button/Button';
import PurchaseOrderColumnToggle from './PurchaseOrderColumnToggle';
import PurchaseOrderSortSelect from './PurchaseOrderSortSelect';

class PurchaseOrderChartPanel extends React.Component {
  constructor(props) {
    super(props);
    this.state = { query: '', page: 0, sort: 'name', expanded: false };
    this.handleSort = this.handleSort.bind(this);
  }

  buildQuery() {
    const params = new URLSearchParams();
    if (this.state.query) {
      params.set('q', this.state.query);
    }
    params.set('page', String(this.state.page));
    params.set('sort', this.state.sort);
    return params.toString();
  }

  formatPercent(ratio) {
    return Math.round(ratio * 1000) / 10 + ' %';
  }

  handleSort(key) {
    this.setState(state => ({ sort: state.sort === key ? '-' + key : key }));
  }

  handleCollapseAll = () => {
    this.setState({ expanded: false });
  };

  render() {
    const { item, onSelect, compact } = this.props;
    const { query, page, sort, expanded } = this.state;

    return (
      <article className="purchase-order-chart-panel">
        <PurchaseOrderColumnToggle />
        <PurchaseOrderSortSelect />
        <Button variant="secondary">Reject</Button>
        <button type="button" onClick={() => this.handleSort('name')}>Sort: {sort}</button>
      </article>
    );
  }
}

export default PurchaseOrderChartPanel;
