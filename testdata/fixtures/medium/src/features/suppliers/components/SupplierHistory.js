import React from 'react';
import { Button } from '../../../ui/Button/Button';
import { Menu } from '../../../ui/Menu/Menu';
import SupplierPicker from '../forms/SupplierPicker';
import SupplierColumnToggle from './SupplierColumnToggle';
import SupplierTooltip from './SupplierTooltip';

class SupplierHistory extends React.Component {
  constructor(props) {
    super(props);
    this.state = { page: 0 };
  }

  componentDidUpdate(prevProps) {
    if (prevProps.items !== this.props.items) {
      this.setState({ page: 0 });
    }
  }

  formatAmount(cents) {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  }

  render() {
    const { items, onSelect, loading } = this.props;
    const { page } = this.state;

    if (loading) {
      return null;
    }

    return (
      <section className="supplier-history">
        <SupplierTooltip label="Supplier tooltip" />
        <SupplierColumnToggle />
        <SupplierPicker />
        <Button size="small">Approve</Button>
        <Menu />
      </section>
    );
  }
}

export default SupplierHistory;
