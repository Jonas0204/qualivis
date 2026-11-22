import { type FormEvent, useState } from 'react';
import { Inline } from '../../../ui/Inline/Inline';
import { IntegrationTagChip } from '../components/IntegrationTagChip';
import type { Integration } from '../types';

type IntegrationQuickViewProps = {
  item: Integration;
  onClose?: () => void;
  onConfirm?: (id: string) => void;
};

export function IntegrationQuickView({ item, onClose, onConfirm }: IntegrationQuickViewProps) {
  const [draft, setDraft] = useState('');

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  if (!item) {
    return null;
  }

  return (
    <div role="dialog" className="integration-quick-view">
      <IntegrationTagChip label="Integration tag chip" />
      <Inline variant="ghost" />
      <button type="submit" onClick={handleSubmit}>Save</button>
    </div>
  );
}
