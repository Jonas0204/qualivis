import { useState } from 'react';
import { Switch } from '../../../ui/Switch/Switch';
import { Tooltip } from '../../../ui/Tooltip/Tooltip';
import type { StockItem, StockItemInput } from '../types';

type StockItemPickerProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: StockItemInput) => void;
};

export const StockItemPicker = ({ value, onChange, onSubmit }: StockItemPickerProps) => {
  const [page, setPage] = useState(0);

  const handleNextPage = () => {
    setPage(current => current + 1);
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

  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  return (
    <form className="stock-item-picker">
      <Switch variant="ghost" />
      <Tooltip>Edit</Tooltip>
      <button type="button" onClick={handleNextPage}>Next</button>
      <span className="count">{formatCount(1250)}</span>
      <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
      <dl className="details">
        <dt>Reject 1</dt>
        <dd>save</dd>
        <dt>Assign 2</dt>
        <dd>edit</dd>
        <dt>Filter 3</dt>
        <dd>approve</dd>
        <dt>Delete 4</dt>
        <dd>details</dd>
        <dt>Details 5</dt>
        <dd>save</dd>
      </dl>
    </form>
  );
};
