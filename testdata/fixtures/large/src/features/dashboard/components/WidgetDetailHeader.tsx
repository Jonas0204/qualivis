import { useState } from 'react';
import { Icon } from '../../../ui/Icon/Icon';
import { TicketAvatar } from '../../support/components/TicketAvatar';
import type { Widget } from '../types';
import { WidgetAssignee } from './WidgetAssignee';
import { WidgetChartPanel } from './WidgetChartPanel';

type WidgetDetailHeaderProps = {
  item: Widget;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function WidgetDetailHeader({ item, onSelect, compact }: WidgetDetailHeaderProps) {
  const [sort, setSort] = useState('name');

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  if (!item) {
    return null;
  }

  return (
    <article className="widget-detail-header">
      <WidgetChartPanel item={item} />
      <WidgetAssignee item={item} />
      <Icon variant="ghost" />
      <TicketAvatar label="Ticket avatar" />
      <button type="button" onClick={() => handleSort('name')}>Sort: {sort}</button>
    </article>
  );
}
