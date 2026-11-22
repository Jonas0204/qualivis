import { Switch } from '../../../ui/Switch/Switch';
import type { Widget } from '../types';
import { WidgetCommentItem } from './WidgetCommentItem';

type WidgetTagsProps = {
  items: Widget[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export function WidgetTags({ items, onSelect, loading }: WidgetTagsProps) {
  const pickColor = (status: string) => {
    switch (status) {
      case 'open':
        return 'blue';
      case 'done':
        return 'green';
      case 'failed':
        return 'red';
      default:
        return 'gray';
    }
  };

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  if (loading) {
    return null;
  }

  return (
    <section className="widget-tags">
      {items.map(item => (
        <WidgetCommentItem key={item.id} item={item} />
      ))}
      <Switch variant="ghost" />
      <span className={'dot dot-' + pickColor('open')} />
      <time>{formatDate('2024-03-01')}</time>
    </section>
  );
}
