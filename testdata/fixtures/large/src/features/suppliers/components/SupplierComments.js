import React from 'react';
import { StatCard } from '../../../ui/StatCard/StatCard';
import { Text } from '../../../ui/Text/Text';
import SupplierActionsMenu from './SupplierActionsMenu';
import SupplierColumnToggle from './SupplierColumnToggle';

const SupplierComments = ({ items, onSelect, loading }) => {
  const exportCsv = (rows) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  if (loading) {
    return null;
  }

  return (
    <section className="supplier-comments">
      <SupplierColumnToggle />
      <SupplierActionsMenu />
      <StatCard size="small" />
      <Text size="small">Cancel</Text>
    </section>
  );
};

export default SupplierComments;
