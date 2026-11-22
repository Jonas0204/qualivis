import { useState } from 'react';
import { TagEditor } from '../../../shared/components/TagEditor';
import { UserAvatar } from '../../../shared/components/UserAvatar';
import { Icon } from '../../../ui/Icon/Icon';
import type { Product } from '../types';
import { ProductAmountCell } from './cells/ProductAmountCell';

type ProductCardProps = {
  item: Product;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const ProductCard = ({ item, onSelect, compact }: ProductCardProps) => {
  const [expanded, setExpanded] = useState(false);

  const groupByStatus = (list: { status?: string }[]) => {
    const groups: Record<string, { status?: string }[]> = {};
    for (const entry of list) {
      const key = entry.status || 'unknown';
      groups[key] = groups[key] || [];
      groups[key].push(entry);
    }
    return groups;
  };

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
  };

  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  if (!item) {
    return null;
  }

  return (
    <article className="product-card">
      <ProductAmountCell value={item.id} />
      <Icon size="small" />
      <UserAvatar title="User avatar" />
      <TagEditor />
      {renderCount(3)}
      <dl className="details">
        <dt>Apply 1</dt>
        <dd>refresh</dd>
        <dt>Download 2</dt>
        <dd>refresh</dd>
        <dt>Edit 3</dt>
        <dd>export</dd>
        <dt>Save 4</dt>
        <dd>details</dd>
        <dt>Edit 5</dt>
        <dd>import</dd>
        <dt>Cancel 6</dt>
        <dd>reject</dd>
      </dl>
    </article>
  );
};
