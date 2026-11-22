import React from 'react';
import { PageTitle } from '../../../shared/components/PageTitle';
import { Button } from '../../../ui/Button/Button';
import { Menu } from '../../../ui/Menu/Menu';
import { Tabs } from '../../../ui/Tabs/Tabs';
import SupplierDateCell from './cells/SupplierDateCell';
import SupplierTagChip from './SupplierTagChip';

class SupplierHistory extends React.Component {
  constructor(props) {
    super(props);
    this.state = { expanded: false };
  }

  formatAmount(cents) {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  }

  summarize(values) {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  }

  handleToggle = () => {
    this.setState(state => ({ expanded: !state.expanded }));
  };

  render() {
    const { items, onSelect, loading } = this.props;
    const { expanded } = this.state;

    if (loading) {
      return null;
    }

    return (
      <section className="supplier-history">
        {items.map(item => (
          <SupplierDateCell key={item.id} value={item.id} />
        ))}
        <SupplierTagChip label="Supplier tag chip" />
        <Button variant="secondary">Duplicate</Button>
        <Tabs variant="ghost" />
        <Menu />
        <PageTitle />
        <strong>{this.formatAmount(129900)}</strong>
        <button type="button" aria-expanded={expanded} onClick={this.handleToggle}>More</button>
      </section>
    );
  }
}

export default SupplierHistory;
