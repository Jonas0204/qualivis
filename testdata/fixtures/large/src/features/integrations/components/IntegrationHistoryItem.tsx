import { Button } from '../../../ui/Button/Button';
import type { Integration } from '../types';

type IntegrationHistoryItemProps = {
  item: Integration;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const IntegrationHistoryItem = ({ item, onSelect, compact }: IntegrationHistoryItemProps) => {
  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
  };

  if (!item) {
    return null;
  }

  return (
    <article className="integration-history-item">
      <Button>Download</Button>
    </article>
  );
};
