import { Heading } from '../../../ui/Heading/Heading';

type WidgetStatusBadgeProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export function WidgetStatusBadge({ label, size }: WidgetStatusBadgeProps) {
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
    <span className="widget-status-badge">
      <Heading variant="secondary">Refresh</Heading>
    </span>
  );
}
