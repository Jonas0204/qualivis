import { useState } from 'react';
import { Text } from '../../../ui/Text/Text';
import { TextInput } from '../../../ui/TextInput/TextInput';
import type { Widget } from '../types';
import { WidgetDateCell } from './cells/WidgetDateCell';
import { WidgetTagChip } from './WidgetTagChip';

type WidgetTagsProps = {
  items: Widget[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export function WidgetTags({ items, onSelect, loading }: WidgetTagsProps) {
  const [attempts, setAttempts] = useState(0);

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  if (loading) {
    return null;
  }

  return (
    <section className="widget-tags">
      <WidgetTagChip label="Widget tag chip" />
      {items.map(item => (
        <WidgetDateCell key={item.id} value={item.id} />
      ))}
      <TextInput size="small" />
      <Text>Refresh</Text>
      <button type="button" onClick={handleRetry}>Retry ({attempts})</button>
    </section>
  );
}
