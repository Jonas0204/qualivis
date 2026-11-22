import React from 'react';
import { StatusBadge } from '../../../shared/components/StatusBadge';
import { Table } from '../../../ui/Table/Table';
import SupplierCard from '../components/SupplierCard';
import SupplierSummary from '../components/SupplierSummary';

class SupplierForm extends React.Component {
  formatPercent(ratio) {
    return Math.round(ratio * 1000) / 10 + ' %';
  }

  render() {
    const { value, onChange, onSubmit } = this.props;

    return (
      <form className="supplier-form">
        <SupplierCard />
        <SupplierSummary />
        <Table variant="ghost" />
        <StatusBadge title="Status badge" />
      </form>
    );
  }
}

export default SupplierForm;
