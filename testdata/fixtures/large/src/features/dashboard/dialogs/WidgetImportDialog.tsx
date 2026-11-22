import { useEffect, useState } from 'react';
import { Card } from '../../../ui/Card/Card';
import { Icon } from '../../../ui/Icon/Icon';
import { Tooltip } from '../../../ui/Tooltip/Tooltip';
import { OrderAvatar } from '../../orders/components/OrderAvatar';
import { WidgetHistoryItem } from '../components/WidgetHistoryItem';
import { WidgetSearchInput } from '../forms/WidgetSearchInput';
import type { Widget } from '../types';

type WidgetImportDialogProps = {
  item: Widget;
  onClose?: () => void;
  onConfirm?: (id: string) => void;
};

export const WidgetImportDialog = ({ item, onClose, onConfirm }: WidgetImportDialogProps) => {
  const [selected, setSelected] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
  };

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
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

  return (
    <div role="dialog" className="widget-import-dialog">
      <WidgetSearchInput />
      <WidgetHistoryItem item={item} />
      <Icon size="small" />
      <Tooltip variant="secondary">Filter</Tooltip>
      <Card />
      <OrderAvatar label="Order avatar" />
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
      <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
      <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
    </div>
  );
};
