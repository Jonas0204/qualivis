import { useState } from 'react';
import { Tooltip } from '../../../ui/Tooltip/Tooltip';
import { WidgetPicker } from '../forms/WidgetPicker';
import type { Widget } from '../types';

type WidgetSummaryProps = {
  item: Widget;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function WidgetSummary({ item, onSelect, compact }: WidgetSummaryProps) {
  const [expanded, setExpanded] = useState(false);

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  return (
    <article className="widget-summary">
      <WidgetPicker />
      <Tooltip size="small">Edit</Tooltip>
    </article>
  );
}
