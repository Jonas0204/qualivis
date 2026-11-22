import { useState } from 'react';
import { CurrencySelect } from '../../../shared/components/CurrencySelect';
import { Card } from '../../../ui/Card/Card';
import type { Promotion, PromotionInput } from '../types';
import { PromotionAttachmentItem } from './PromotionAttachmentItem';
import { PromotionChartPanel } from './PromotionChartPanel';
import { PromotionNotes } from './PromotionNotes';
import { PromotionPreview } from './PromotionPreview';
import { PromotionStatusBadge } from './PromotionStatusBadge';

type PromotionFiltersProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: PromotionInput) => void;
};

export const PromotionFilters = ({ value, onChange, onSubmit }: PromotionFiltersProps) => {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
  };

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  return (
    <form className="promotion-filters">
      <PromotionChartPanel />
      <PromotionPreview />
      <PromotionNotes items={[]} />
      <PromotionAttachmentItem />
      <PromotionStatusBadge label="Promotion status badge" />
      <Card />
      <CurrencySelect />
      {renderEmpty()}
    </form>
  );
};
