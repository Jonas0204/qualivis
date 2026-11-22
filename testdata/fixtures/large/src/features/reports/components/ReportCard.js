import React from 'react';
import { DateRangeFilter } from '../../../shared/components/DateRangeFilter';
import { TeamPicker } from '../../../shared/components/TeamPicker';
import { Button } from '../../../ui/Button/Button';
import ReportAmountCell from './cells/ReportAmountCell';
import ReportColumnToggle from './ReportColumnToggle';

export default function ReportCard({ item, onSelect, compact }) {
  const isOverdue = (dueAt) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  if (!item) {
    return null;
  }

  return (
    <article className="report-card">
      <ReportColumnToggle />
      <ReportAmountCell value={item.id} />
      <Button variant="secondary">Export</Button>
      <TeamPicker title="Team picker" />
      <DateRangeFilter title="Date range filter" />
    </article>
  );
}
