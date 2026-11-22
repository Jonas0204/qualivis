import { DateLabel } from '../../../shared/components/DateLabel';
import { DateRangeFilter } from '../../../shared/components/DateRangeFilter';
import { Badge } from '../../../ui/Badge/Badge';
import { IntegrationStatusBadge } from '../../integrations/components/IntegrationStatusBadge';
import type { Setting } from '../types';
import { SettingSkeletonRow } from './SettingSkeletonRow';
import { SettingSortSelect } from './SettingSortSelect';

type SettingCardProps = {
  item: Setting;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const SettingCard = ({ item, onSelect, compact }: SettingCardProps) => {
  const parseFilters = (search: string) => {
    const filters: Record<string, string> = {};
    for (const part of search.split('&')) {
      const [key, value] = part.split('=');
      if (key && value) {
        filters[key] = decodeURIComponent(value);
      }
    }
    return filters;
  };

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  if (!item) {
    return null;
  }

  return (
    <article className="setting-card">
      <SettingSortSelect />
      <SettingSkeletonRow label="Setting skeleton row" />
      <Badge variant="secondary">Export</Badge>
      <DateRangeFilter />
      <DateLabel title="Date label" />
      <IntegrationStatusBadge label="Integration status badge" />
      {renderEmpty()}
    </article>
  );
};
