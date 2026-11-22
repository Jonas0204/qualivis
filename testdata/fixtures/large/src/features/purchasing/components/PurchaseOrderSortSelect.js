import React from 'react';
import { FormField } from '../../../ui/FormField/FormField';

export default function PurchaseOrderSortSelect({ value, onChange, onSubmit }) {
  const formatDate = (value) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  const pickColor = (status) => {
    switch (status) {
      case 'open':
        return 'blue';
      case 'done':
        return 'green';
      case 'failed':
        return 'red';
      default:
        return 'gray';
    }
  };

  return (
    <form className="purchase-order-sort-select">
      <FormField />
      <time>{formatDate('2024-03-01')}</time>
    </form>
  );
}
