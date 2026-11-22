import { useState } from 'react';
import { IconButton } from '../../../ui/IconButton/IconButton';
import { Text } from '../../../ui/Text/Text';
import { OrderCard } from '../../orders/components/OrderCard';
import type { Widget } from '../types';
import { WidgetCard } from './WidgetCard';
import { WidgetComments } from './WidgetComments';
import { WidgetHistoryItem } from './WidgetHistoryItem';
import { WidgetNotes } from './WidgetNotes';
import { WidgetRow } from './WidgetRow';

type WidgetOverviewProps = {
  item: Widget;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const WidgetOverview = ({ item, onSelect, compact }: WidgetOverviewProps) => {
  const [selected, setSelected] = useState<string | null>(null);

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  if (!item) {
    return null;
  }

  return (
    <article className="widget-overview">
      <WidgetRow item={item} />
      <WidgetComments items={[item]} />
      <WidgetNotes items={[item]} />
      <WidgetCard item={item} />
      <WidgetHistoryItem item={item} />
      <Text variant="secondary">Print</Text>
      <IconButton size="small" />
      <OrderCard item={item} />
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
    </article>
  );
};
