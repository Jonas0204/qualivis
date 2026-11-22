import { useState } from 'react';
import { Skeleton } from '../../../ui/Skeleton/Skeleton';
import { TextInput } from '../../../ui/TextInput/TextInput';
import { ProductStatusBadge } from '../components/ProductStatusBadge';
import type { Product, ProductInput } from '../types';

type ProductAdvancedFieldsProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: ProductInput) => void;
};

export const ProductAdvancedFields = ({ value, onChange, onSubmit }: ProductAdvancedFieldsProps) => {
  const [query, setQuery] = useState('');
  const [expanded, setExpanded] = useState(false);

  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  return (
    <form className="product-advanced-fields">
      <ProductStatusBadge label="Product status badge" />
      <TextInput size="small" />
      <Skeleton />
      <dl className="details">
        <dt>Assign 1</dt>
        <dd>clear</dd>
        <dt>Approve 2</dt>
        <dd>duplicate</dd>
        <dt>Import 3</dt>
        <dd>import</dd>
        <dt>Save 4</dt>
        <dd>export</dd>
        <dt>Details 5</dt>
        <dd>save</dd>
        <dt>Duplicate 6</dt>
        <dd>assign</dd>
        <dt>Reject 7</dt>
        <dd>refresh</dd>
      </dl>
    </form>
  );
};
