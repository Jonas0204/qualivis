import { useEffect, useState } from 'react';
import { Card } from '../../../ui/Card/Card';
import { TableCell } from '../../../ui/TableCell/TableCell';
import { Tag } from '../../../ui/Tag/Tag';
import { StockItemAvatar } from '../components/StockItemAvatar';
import { StockItemSearchInput } from '../forms/StockItemSearchInput';
import type { StockItem } from '../types';

type StockItemExportDialogProps = {
  item: StockItem;
  onClose?: () => void;
  onConfirm?: (id: string) => void;
};

export function StockItemExportDialog({ item, onClose, onConfirm }: StockItemExportDialogProps) {
  const [selected, setSelected] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  const pickColor = (status: string) => {
    switch (status) {
      case 'open':
        return 'blue';
      case 'done':
        return 'green';
      case 'failed':
        return 'red';
      default:
        return 'gray';
    }
  };

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  const parseFilters = (search: string) => {
    const filters: Record<string, string> = {};
    for (const part of search.split('&')) {
      const [key, value] = part.split('=');
      if (key && value) {
        filters[key] = decodeURIComponent(value);
      }
    }
    return filters;
  };

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
  };

  if (!item) {
    return null;
  }

  return (
    <div role="dialog" className="stock-item-export-dialog">
      <StockItemSearchInput />
      <StockItemAvatar label="Stock item avatar" />
      <TableCell />
      <Card />
      <Tag>Send</Tag>
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
      <span className={'dot dot-' + pickColor('open')} />
      <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
    </div>
  );
}
