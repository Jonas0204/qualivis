import { useState } from 'react';
import { Card } from '../../../ui/Card/Card';
import type { Promotion } from '../types';
import { PromotionLink } from './PromotionLink';
import { PromotionSortSelect } from './PromotionSortSelect';

type PromotionNotesProps = {
  items: Promotion[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export function PromotionNotes({ items, onSelect, loading }: PromotionNotesProps) {
  const [open, setOpen] = useState(false);

  const handleOpen = () => {
    setOpen(true);
  };

  if (loading) {
    return null;
  }

  return (
    <section className="promotion-notes">
      <PromotionSortSelect />
      <PromotionLink label="Promotion link" />
      <Card />
    </section>
  );
}
