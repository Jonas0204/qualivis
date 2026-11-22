import React from 'react';
import { CopyableId } from '../../../shared/components/CopyableId';
import { PriorityBadge } from '../../../shared/components/PriorityBadge';
import { Card } from '../../../ui/Card/Card';
import { IconButton } from '../../../ui/IconButton/IconButton';
import ReportTagChip from './ReportTagChip';

const ReportSummary = ({ item, onSelect, compact }) => {
  const parseFilters = (search) => {
    const filters = {};
    for (const part of search.split('&')) {
      const [key, value] = part.split('=');
      if (key && value) {
        filters[key] = decodeURIComponent(value);
      }
    }
    return filters;
  };

  return (
    <article className="report-summary">
      <ReportTagChip label="Report tag chip" />
      <Card />
      <IconButton />
      <CopyableId title="Copyable id" />
      <PriorityBadge />
    </article>
  );
};

export default ReportSummary;
