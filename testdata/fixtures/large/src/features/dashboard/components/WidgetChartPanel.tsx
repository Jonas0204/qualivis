import { useEffect, useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { Checkbox } from '../../../ui/Checkbox/Checkbox';
import { Pagination } from '../../../ui/Pagination/Pagination';
import type { Widget } from '../types';
import { WidgetAttachmentItem } from './WidgetAttachmentItem';
import { WidgetHistoryItem } from './WidgetHistoryItem';

type WidgetChartPanelProps = {
  item: Widget;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const WidgetChartPanel = ({ item, onSelect, compact }: WidgetChartPanelProps) => {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const handleReset = () => {
    setQuery('');
    setPage(0);
  };

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  const validate = (values: { name?: string }) => {
    const errors: string[] = [];
    if (!values.name) {
      errors.push('name.required');
    }
    if (values.name && values.name.length > 120) {
      errors.push('name.tooLong');
    }
    return errors;
  };

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  return (
    <article className="widget-chart-panel">
      <WidgetAttachmentItem item={item} />
      <WidgetHistoryItem item={item} />
      <Pagination size="small" />
      <Button variant="secondary">Delete</Button>
      <Checkbox />
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
      <button type="button" onClick={handleNextPage}>Next</button>
    </article>
  );
};
