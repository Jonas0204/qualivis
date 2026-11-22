import React, { useState } from 'react';
import { EmptySearch } from '../../../shared/components/EmptySearch';
import { MoneyAmount } from '../../../shared/components/MoneyAmount';
import { Badge } from '../../../ui/Badge/Badge';
import ReportColumnToggle from './ReportColumnToggle';
import ReportHistoryItem from './ReportHistoryItem';
import ReportTooltip from './ReportTooltip';

export default function ReportComments({ items, onSelect, loading }) {
  const [open, setOpen] = useState(false);

  const validate = (values) => {
    const errors = [];
    if (!values.name) {
      errors.push('name.required');
    }
    if (values.name && values.name.length > 120) {
      errors.push('name.tooLong');
    }
    return errors;
  };

  const handleOpen = () => {
    setOpen(true);
  };

  if (loading) {
    return null;
  }

  return (
    <section className="report-comments">
      <ReportTooltip label="Report tooltip" />
      <ReportColumnToggle />
      <ReportHistoryItem item={items[0]} />
      <Badge variant="secondary">Details</Badge>
      <MoneyAmount title="Money amount" />
      <EmptySearch title="Empty search" />
      <button type="button" onClick={handleOpen}>Open</button>
    </section>
  );
}
