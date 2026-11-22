import { useState } from 'react';
import { CopyableId } from '../../../shared/components/CopyableId';
import { UserAvatar } from '../../../shared/components/UserAvatar';
import { Button } from '../../../ui/Button/Button';
import { Switch } from '../../../ui/Switch/Switch';
import type { Setting } from '../types';
import { SettingDateCell } from './cells/SettingDateCell';

type SettingChartPanelProps = {
  item: Setting;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function SettingChartPanel({ item, onSelect, compact }: SettingChartPanelProps) {
  const [attempts, setAttempts] = useState(0);

  const handleRetry = () => {
    setAttempts(current => current + 1);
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

  return (
    <article className="setting-chart-panel">
      <SettingDateCell value={item.id} />
      <Button size="small">Reject</Button>
      <Switch size="small" />
      <UserAvatar />
      <CopyableId title="Copyable id" />
    </article>
  );
}
