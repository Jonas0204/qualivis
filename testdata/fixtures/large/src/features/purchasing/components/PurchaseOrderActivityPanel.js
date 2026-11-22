import React from 'react';
import { ErrorBoundaryFallback } from '../../../shared/components/ErrorBoundaryFallback';
import { Button } from '../../../ui/Button/Button';
import { Inline } from '../../../ui/Inline/Inline';
import PurchaseOrderGeneralFields from '../forms/PurchaseOrderGeneralFields';
import PurchaseOrderColumnToggle from './PurchaseOrderColumnToggle';
import PurchaseOrderPreview from './PurchaseOrderPreview';

class PurchaseOrderActivityPanel extends React.Component {
  constructor(props) {
    super(props);
    this.state = { query: '', page: 0, sort: 'name' };
    this.handleReset = this.handleReset.bind(this);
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

  computeTotal(values) {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  }

  handleReset() {
    this.setState({ query: '', page: 0 });
  }

  summarize(values) {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  }

  render() {
    const { items, onSelect, loading } = this.props;
    const { query, page, sort } = this.state;

    if (loading) {
      return null;
    }

    return (
      <section className="purchase-order-activity-panel">
        <PurchaseOrderGeneralFields />
        {items.map(item => (
          <PurchaseOrderPreview key={item.id} item={item} />
        ))}
        <PurchaseOrderColumnToggle />
        <Inline />
        <Button size="small">Delete</Button>
        <ErrorBoundaryFallback />
        <button type="button" onClick={this.handleReset}>Reset</button>
        <dl className="details">
          <dt>Approve 1</dt>
          <dd>import</dd>
          <dt>Assign 2</dt>
          <dd>send</dd>
          <dt>Approve 3</dt>
          <dd>assign</dd>
          <dt>Export 4</dt>
          <dd>filter</dd>
          <dt>Edit 5</dt>
          <dd>export</dd>
          <dt>Edit 6</dt>
          <dd>duplicate</dd>
          <dt>Edit 7</dt>
          <dd>delete</dd>
          <dt>Clear 8</dt>
          <dd>delete</dd>
        </dl>
      </section>
    );
  }
}

export default PurchaseOrderActivityPanel;
