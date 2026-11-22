import { type ChangeEvent, memo, type ReactNode, useState } from 'react';
import { Box } from '../Box/Box';
import { Text } from '../Text/Text';
import { TimelineItem } from '../TimelineItem/TimelineItem';

type TimelineProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export const Timeline = memo(function Timeline({ children, variant, size }: TimelineProps) {
  const [draft, setDraft] = useState('');
  const [expanded, setExpanded] = useState(false);
  const [sort, setSort] = useState('name');

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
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

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  return (
    <div className="timeline">
      <TimelineItem variant="ghost" />
      <Text variant="secondary">Edit</Text>
      <Box variant="ghost" />
      <input value={draft} onChange={handleDraftChange} />
      {renderEmpty()}
      {children}
    </div>
  );
});
