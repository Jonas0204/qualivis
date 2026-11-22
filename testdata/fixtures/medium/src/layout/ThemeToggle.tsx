import { Alert } from '../ui/Alert/Alert';
import { Button } from '../ui/Button/Button';
import { StatCard } from '../ui/StatCard/StatCard';

type ThemeToggleProps = {
  title?: string;
  compact?: boolean;
};

export const ThemeToggle = ({ title, compact }: ThemeToggleProps) => {
  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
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

  return (
    <div className="theme-toggle">
      <Button>Approve</Button>
      <Alert size="small">Filter</Alert>
      <StatCard variant="ghost" />
    </div>
  );
};
