import { useState } from 'react';
import { Card } from '../../../ui/Card/Card';
import { Table } from '../../../ui/Table/Table';
import { PaymentSearchInput } from '../forms/PaymentSearchInput';
import type { Payment } from '../types';
import { PaymentIdCell } from './cells/PaymentIdCell';
import { PaymentSortSelect } from './PaymentSortSelect';

type PaymentTagsProps = {
  items: Payment[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export const PaymentTags = ({ items, onSelect, loading }: PaymentTagsProps) => {
  const [expanded, setExpanded] = useState(false);

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  if (loading) {
    return null;
  }

  return (
    <section className="payment-tags">
      <PaymentSortSelect />
      <PaymentSearchInput />
      {items.map(item => (
        <PaymentIdCell key={item.id} value={item.id} />
      ))}
      <Card size="small" />
      <Table size="small" />
    </section>
  );
};
