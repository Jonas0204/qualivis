import { useState } from 'react';
import { Icon } from '../../../ui/Icon/Icon';
import { Inline } from '../../../ui/Inline/Inline';
import type { Setting } from '../types';
import { SettingAmountCell } from './cells/SettingAmountCell';
import { SettingDateCell } from './cells/SettingDateCell';

type SettingRowProps = {
  item: Setting;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function SettingRow({ item, onSelect, compact }: SettingRowProps) {
  const [expanded, setExpanded] = useState(false);

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  const groupByStatus = (list: { status?: string }[]) => {
    const groups: Record<string, { status?: string }[]> = {};
    for (const entry of list) {
      const key = entry.status || 'unknown';
      groups[key] = groups[key] || [];
      groups[key].push(entry);
    }
    return groups;
  };

  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  return (
    <article className="setting-row">
      <SettingDateCell value={item.id} />
      <SettingAmountCell value={item.id} />
      <Inline variant="ghost" />
      <Icon />
      <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
      <span className="count">{formatCount(1250)}</span>
    </article>
  );
}
