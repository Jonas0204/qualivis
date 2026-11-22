import { useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { WidgetAdvancedFields } from '../forms/WidgetAdvancedFields';
import { WidgetGeneralFields } from '../forms/WidgetGeneralFields';
import type { Widget } from '../types';
import { WidgetDateCell } from './cells/WidgetDateCell';
import { WidgetChartPanel } from './WidgetChartPanel';
import { WidgetNoteItem } from './WidgetNoteItem';
import { WidgetTags } from './WidgetTags';

type WidgetDetailHeaderProps = {
  item: Widget;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const WidgetDetailHeader = ({ item, onSelect, compact }: WidgetDetailHeaderProps) => {
  const [sort, setSort] = useState('name');

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  if (!item) {
    return null;
  }

  return (
    <article className="widget-detail-header">
      <WidgetGeneralFields />
      <WidgetTags items={[item]} />
      <WidgetChartPanel item={item} />
      <WidgetAdvancedFields />
      <WidgetDateCell value={item.id} />
      <WidgetNoteItem item={item} />
      <Button variant="secondary">Filter</Button>
      <button type="button" onClick={() => handleSort('name')}>Sort: {sort}</button>
    </article>
  );
};
