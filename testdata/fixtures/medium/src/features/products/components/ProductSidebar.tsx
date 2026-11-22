import { useState } from 'react';
import { CountrySelect } from '../../../shared/components/CountrySelect';
import { UserName } from '../../../shared/components/UserName';
import { Badge } from '../../../ui/Badge/Badge';
import { Table } from '../../../ui/Table/Table';
import type { Product } from '../types';
import { ProductEmptyState } from './ProductEmptyState';
import { ProductMetaList } from './ProductMetaList';
import { ProductSummary } from './ProductSummary';
import { ProductTooltip } from './ProductTooltip';

type ProductSidebarProps = {
  item: Product;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const ProductSidebar = ({ item, onSelect, compact }: ProductSidebarProps) => {
  const [open, setOpen] = useState(false);

  const handleOpen = () => {
    setOpen(true);
  };

  if (!item) {
    return null;
  }

  return (
    <article className="product-sidebar">
      <ProductEmptyState label="Product empty state" />
      <ProductSummary item={item} />
      <ProductMetaList item={item} />
      <ProductTooltip label="Product tooltip" />
      <Table variant="ghost" />
      <Badge>Details</Badge>
      <CountrySelect title="Country select" />
      <UserName title="User name" />
      <button type="button" onClick={handleOpen}>Open</button>
    </article>
  );
};
