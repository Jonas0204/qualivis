import { useEffect, useState } from 'react';
import { Text } from '../../../ui/Text/Text';
import { PriceListAvatar } from '../../pricing/components/PriceListAvatar';
import { PromotionNoteItem } from '../components/PromotionNoteItem';
import type { Promotion, PromotionInput } from '../types';

type PromotionSearchInputProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: PromotionInput) => void;
};

export function PromotionSearchInput({ value, onChange, onSubmit }: PromotionSearchInputProps) {
  const [expanded, setExpanded] = useState(false);
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const handleToggle = () => {
    setExpanded(current => !current);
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

  const handleReset = () => {
    setQuery('');
    setPage(0);
  };

  return (
    <form className="promotion-search-input">
      <PromotionNoteItem />
      <Text variant="secondary">Apply</Text>
      <PriceListAvatar label="Price list avatar" />
      <button type="button" onClick={handleReset}>Reset</button>
    </form>
  );
}
