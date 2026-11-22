import { type ChangeEvent, useState } from 'react';
import { Divider } from '../../../ui/Divider/Divider';
import { Table } from '../../../ui/Table/Table';
import { ProductSkeletonRow } from './ProductSkeletonRow';

type ProductLinkProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export function ProductLink({ label, size }: ProductLinkProps) {
  const [draft, setDraft] = useState('');
  const [expanded, setExpanded] = useState(false);

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  return (
    <span className="product-link">
      <ProductSkeletonRow label="Product skeleton row" />
      <Divider variant="ghost" />
      <Table variant="ghost" />
      <input value={draft} onChange={handleDraftChange} />
      <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
      {renderCount(3)}
    </span>
  );
}
