import { memo, useState } from 'react';
import { Card } from '../../../ui/Card/Card';
import { Icon } from '../../../ui/Icon/Icon';
import { PromotionNoteItem } from './PromotionNoteItem';

type PromotionLinkProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export const PromotionLink = memo(function PromotionLink({ label, size }: PromotionLinkProps) {
  const [sort, setSort] = useState('name');

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  return (
    <span className="promotion-link">
      <PromotionNoteItem />
      <Card />
      <Icon variant="ghost" />
      <button type="button" onClick={() => handleSort('name')}>Sort: {sort}</button>
    </span>
  );
});
