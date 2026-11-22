import { Badge } from '../../../ui/Badge/Badge';
import { Modal } from '../../../ui/Modal/Modal';
import type { Integration } from '../types';

type IntegrationNoteItemProps = {
  item: Integration;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const IntegrationNoteItem = ({ item, onSelect, compact }: IntegrationNoteItemProps) => {
  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  return (
    <article className="integration-note-item">
      <Modal variant="ghost" />
      <Badge variant="secondary">Assign</Badge>
      <strong>{formatAmount(129900)}</strong>
    </article>
  );
};
