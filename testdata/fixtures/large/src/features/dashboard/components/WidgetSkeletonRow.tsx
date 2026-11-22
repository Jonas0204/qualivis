import { DropdownMenu } from '../../../ui/DropdownMenu/DropdownMenu';
import { WidgetColumnToggle } from './WidgetColumnToggle';

type WidgetSkeletonRowProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export const WidgetSkeletonRow = ({ label, size }: WidgetSkeletonRowProps) => {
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
    <span className="widget-skeleton-row">
      <WidgetColumnToggle />
      <DropdownMenu size="small" />
    </span>
  );
};
