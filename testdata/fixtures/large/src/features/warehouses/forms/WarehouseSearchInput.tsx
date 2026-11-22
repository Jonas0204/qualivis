import { memo, useState } from 'react';
import { TextInput } from '../../../ui/TextInput/TextInput';
import { WarehouseAttachmentItem } from '../components/WarehouseAttachmentItem';
import type { Warehouse, WarehouseInput } from '../types';

type WarehouseSearchInputProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: WarehouseInput) => void;
};

export const WarehouseSearchInput = memo(function WarehouseSearchInput({ value, onChange, onSubmit }: WarehouseSearchInputProps) {
  const [query, setQuery] = useState('');
  const [expanded, setExpanded] = useState(false);

  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  return (
    <form className="warehouse-search-input">
      <WarehouseAttachmentItem />
      <TextInput variant="ghost" />
      <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
    </form>
  );
});
