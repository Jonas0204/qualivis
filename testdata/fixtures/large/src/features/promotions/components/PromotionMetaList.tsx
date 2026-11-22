import { useState } from 'react';
import { EmailLink } from '../../../shared/components/EmailLink';
import { Tag } from '../../../ui/Tag/Tag';
import type { Promotion } from '../types';
import { PromotionAttachmentItem } from './PromotionAttachmentItem';
import { PromotionSkeletonRow } from './PromotionSkeletonRow';

type PromotionMetaListProps = {
  item: Promotion;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function PromotionMetaList({ item, onSelect, compact }: PromotionMetaListProps) {
  const [selected, setSelected] = useState<string | null>(null);
  const [sort, setSort] = useState('name');

  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
  };

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  return (
    <article className="promotion-meta-list">
      <PromotionSkeletonRow label="Promotion skeleton row" />
      <PromotionAttachmentItem item={item} />
      <Tag size="small">Clear</Tag>
      <EmailLink title="Email link" />
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
      <button type="button" onClick={() => handleSort('name')}>Sort: {sort}</button>
    </article>
  );
}
