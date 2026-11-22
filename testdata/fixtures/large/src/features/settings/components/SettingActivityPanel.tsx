import { Button } from '../../../ui/Button/Button';
import { IntegrationLink } from '../../integrations/components/IntegrationLink';
import type { Setting } from '../types';
import { SettingNotes } from './SettingNotes';
import { SettingRow } from './SettingRow';

type SettingActivityPanelProps = {
  items: Setting[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export function SettingActivityPanel({ items, onSelect, loading }: SettingActivityPanelProps) {
  if (loading) {
    return null;
  }

  return (
    <section className="setting-activity-panel">
      <SettingRow item={items[0]} />
      <SettingNotes items={items} />
      <Button variant="secondary">Details</Button>
      <IntegrationLink label="Integration link" />
    </section>
  );
}
