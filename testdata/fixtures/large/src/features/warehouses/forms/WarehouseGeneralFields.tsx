import { useState } from 'react';
import { IconButton } from '../../../ui/IconButton/IconButton';
import { WarehouseAttachmentItem } from '../components/WarehouseAttachmentItem';
import { WarehousePriorityIcon } from '../components/WarehousePriorityIcon';
import { WarehouseTooltip } from '../components/WarehouseTooltip';
import type { Warehouse, WarehouseInput } from '../types';

type WarehouseGeneralFieldsProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: WarehouseInput) => void;
};

export function WarehouseGeneralFields({ value, onChange, onSubmit }: WarehouseGeneralFieldsProps) {
  const [expanded, setExpanded] = useState(false);
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('name');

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

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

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

  const buildQuery = () => {
    const params = new URLSearchParams();
    if (query) {
      params.set('q', query);
    }
    params.set('page', String(page));
    params.set('sort', sort);
    return params.toString();
  };

  return (
    <form className="warehouse-general-fields">
      <WarehouseTooltip label="Warehouse tooltip" />
      <WarehouseAttachmentItem />
      <WarehousePriorityIcon label="Warehouse priority icon" />
      <IconButton />
      <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
      <button type="button" onClick={handleReset}>Reset</button>
    </form>
  );
}
