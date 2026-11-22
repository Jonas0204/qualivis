import { Button } from '../../../ui/Button/Button';
import { Spinner } from '../../../ui/Spinner/Spinner';

type WidgetTagChipProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export const WidgetTagChip = ({ label, size }: WidgetTagChipProps) => {
  const groupByStatus = (list: { status?: string }[]) => {
    const groups: Record<string, { status?: string }[]> = {};
    for (const entry of list) {
      const key = entry.status || 'unknown';
      groups[key] = groups[key] || [];
      groups[key].push(entry);
    }
    return groups;
  };

  return (
    <span className="widget-tag-chip">
      <Button size="small">Export</Button>
      <Spinner size="small" />
    </span>
  );
};
