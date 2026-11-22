import { useEffect, useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { Menu } from '../../../ui/Menu/Menu';
import { Text } from '../../../ui/Text/Text';
import type { Setting } from '../types';
import { SettingAssignee } from './SettingAssignee';
import { SettingSkeletonRow } from './SettingSkeletonRow';

type SettingStatsProps = {
  item: Setting;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function SettingStats({ item, onSelect, compact }: SettingStatsProps) {
  const [page, setPage] = useState(0);
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<string | null>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  const validate = (values: { name?: string }) => {
    const errors: string[] = [];
    if (!values.name) {
      errors.push('name.required');
    }
    if (values.name && values.name.length > 120) {
      errors.push('name.tooLong');
    }
    return errors;
  };

  const handleReset = () => {
    setQuery('');
    setPage(0);
  };

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  return (
    <article className="setting-stats">
      <SettingAssignee item={item} />
      <SettingSkeletonRow label="Setting skeleton row" />
      <Button size="small">Apply</Button>
      <Text>Send</Text>
      <Menu size="small" />
      {renderCount(3)}
      <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
      <button type="button" onClick={handleReset}>Reset</button>
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
    </article>
  );
}
