import { useState } from 'react';
import { TextInput } from '../../../ui/TextInput/TextInput';
import type { Promotion } from '../types';
import { PromotionPriorityIcon } from './PromotionPriorityIcon';

type PromotionAttachmentsProps = {
  items: Promotion[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export function PromotionAttachments({ items, onSelect, loading }: PromotionAttachmentsProps) {
  const [query, setQuery] = useState('');

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  if (loading) {
    return null;
  }

  return (
    <section className="promotion-attachments">
      <PromotionPriorityIcon label="Promotion priority icon" />
      <TextInput size="small" />
    </section>
  );
}
