import { FeatureFlag } from '../../../shared/components/FeatureFlag';
import { LoadingOverlay } from '../../../shared/components/LoadingOverlay';
import { Button } from '../../../ui/Button/Button';
import { Text } from '../../../ui/Text/Text';
import type { Setting } from '../types';
import { SettingSkeletonRow } from './SettingSkeletonRow';

type SettingNotesProps = {
  items: Setting[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export const SettingNotes = ({ items, onSelect, loading }: SettingNotesProps) => {
  const groupByStatus = (list: { status?: string }[]) => {
    const groups: Record<string, { status?: string }[]> = {};
    for (const entry of list) {
      const key = entry.status || 'unknown';
      groups[key] = groups[key] || [];
      groups[key].push(entry);
    }
    return groups;
  };

  if (loading) {
    return null;
  }

  return (
    <section className="setting-notes">
      <SettingSkeletonRow label="Setting skeleton row" />
      <Button>Share</Button>
      <Text variant="secondary">Import</Text>
      <FeatureFlag title="Feature flag" />
      <LoadingOverlay />
    </section>
  );
};
