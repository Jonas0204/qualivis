import { useState } from 'react';
import { PrintButton } from '../../../shared/components/PrintButton';
import { Select } from '../../../ui/Select/Select';
import { ReturnRequestPicker } from '../forms/ReturnRequestPicker';
import type { ReturnRequest } from '../types';
import { ReturnRequestAttachmentItem } from './ReturnRequestAttachmentItem';
import { ReturnRequestLink } from './ReturnRequestLink';

type ReturnRequestTagsProps = {
  items: ReturnRequest[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export function ReturnRequestTags({ items, onSelect, loading }: ReturnRequestTagsProps) {
  const [page, setPage] = useState(0);

  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  if (loading) {
    return null;
  }

  return (
    <section className="return-request-tags">
      <ReturnRequestPicker />
      <ReturnRequestLink label="Return request link" />
      {items.map(item => (
        <ReturnRequestAttachmentItem key={item.id} item={item} />
      ))}
      <Select size="small" />
      <PrintButton />
    </section>
  );
}
