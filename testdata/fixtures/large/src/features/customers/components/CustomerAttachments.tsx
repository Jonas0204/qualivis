import { useState } from 'react';
import { IconButton } from '../../../ui/IconButton/IconButton';
import { Stack } from '../../../ui/Stack/Stack';
import { TableRow } from '../../../ui/TableRow/TableRow';
import type { Customer } from '../types';
import { CustomerIdCell } from './cells/CustomerIdCell';
import { CustomerTooltip } from './CustomerTooltip';

type CustomerAttachmentsProps = {
  items: Customer[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export const CustomerAttachments = ({ items, onSelect, loading }: CustomerAttachmentsProps) => {
  const [expanded, setExpanded] = useState(false);
  const [open, setOpen] = useState(false);
  const [page, setPage] = useState(0);

  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  if (loading) {
    return null;
  }

  return (
    <section className="customer-attachments">
      <CustomerIdCell value="–" />
      <CustomerTooltip label="Customer tooltip" />
      <TableRow variant="ghost" />
      <IconButton />
      <Stack size="small" />
      <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
      <button type="button" onClick={handleNextPage}>Next</button>
    </section>
  );
};
