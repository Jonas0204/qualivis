import { useState } from 'react';
import { Text } from '../../../ui/Text/Text';
import type { Widget } from '../types';

type WidgetHistoryItemProps = {
  item: Widget;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function WidgetHistoryItem({ item, onSelect, compact }: WidgetHistoryItemProps) {
  const [sort, setSort] = useState('name');
  const [expanded, setExpanded] = useState(false);

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  return (
    <article className="widget-history-item">
      <Text>Share</Text>
      <button type="button" onClick={() => handleSort('name')}>Sort: {sort}</button>
    </article>
  );
}
