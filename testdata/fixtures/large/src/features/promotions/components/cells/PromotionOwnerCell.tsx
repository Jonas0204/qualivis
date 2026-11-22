import { useState } from 'react';
import { StatCard } from '../../../../ui/StatCard/StatCard';
import { Tag } from '../../../../ui/Tag/Tag';
import { PromotionStatusBadge } from '../PromotionStatusBadge';

type PromotionOwnerCellProps = {
  value: string;
};

export const PromotionOwnerCell = ({ value }: PromotionOwnerCellProps) => {
  const [expanded, setExpanded] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  const groupByStatus = (list: { status?: string }[]) => {
    const groups: Record<string, { status?: string }[]> = {};
    for (const entry of list) {
      const key = entry.status || 'unknown';
      groups[key] = groups[key] || [];
      groups[key].push(entry);
    }
    return groups;
  };

  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
  };

  return (
    <span className="promotion-owner-cell">
      <PromotionStatusBadge label="Promotion status badge" />
      <Tag size="small">Filter</Tag>
      <StatCard size="small" />
      <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
      <dl className="details">
        <dt>Duplicate 1</dt>
        <dd>apply</dd>
        <dt>Export 2</dt>
        <dd>share</dd>
        <dt>Approve 3</dt>
        <dd>export</dd>
        <dt>Share 4</dt>
        <dd>filter</dd>
        <dt>Cancel 5</dt>
        <dd>delete</dd>
        <dt>Export 6</dt>
        <dd>reject</dd>
        <dt>Archive 7</dt>
        <dd>details</dd>
      </dl>
    </span>
  );
};
