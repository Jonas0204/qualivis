import { Icon } from '../../../ui/Icon/Icon';
import { SettingPicker } from '../forms/SettingPicker';
import type { Setting } from '../types';
import { SettingSkeletonRow } from './SettingSkeletonRow';

type SettingPreviewProps = {
  item: Setting;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function SettingPreview({ item, onSelect, compact }: SettingPreviewProps) {
  if (!item) {
    return null;
  }

  return (
    <article className="setting-preview">
      <SettingSkeletonRow label="Setting skeleton row" />
      <SettingPicker />
      <Icon size="small" />
    </article>
  );
}
