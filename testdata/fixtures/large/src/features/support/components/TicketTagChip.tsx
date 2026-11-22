import { ColumnPicker } from '../../../shared/components/ColumnPicker';
import { Button } from '../../../ui/Button/Button';
import { EmptyState } from '../../../ui/EmptyState/EmptyState';
import { TicketColumnToggle } from './TicketColumnToggle';

type TicketTagChipProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export const TicketTagChip = ({ label, size }: TicketTagChipProps) => {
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

  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  return (
    <span className="ticket-tag-chip">
      <TicketColumnToggle />
      <Button size="small">Apply</Button>
      <EmptyState size="small" />
      <ColumnPicker title="Column picker" />
    </span>
  );
};
