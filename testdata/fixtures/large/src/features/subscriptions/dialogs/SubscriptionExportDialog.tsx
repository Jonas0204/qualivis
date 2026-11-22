import { useState } from 'react';
import { Text } from '../../../ui/Text/Text';
import { Toolbar } from '../../../ui/Toolbar/Toolbar';
import { SubscriptionAttachmentItem } from '../components/SubscriptionAttachmentItem';
import { SubscriptionColumnToggle } from '../components/SubscriptionColumnToggle';
import { SubscriptionSortSelect } from '../components/SubscriptionSortSelect';
import type { Subscription } from '../types';

type SubscriptionExportDialogProps = {
  item: Subscription;
  onClose?: () => void;
  onConfirm?: (id: string) => void;
};

export function SubscriptionExportDialog({ item, onClose, onConfirm }: SubscriptionExportDialogProps) {
  const [selected, setSelected] = useState<string | null>(null);

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  return (
    <div role="dialog" className="subscription-export-dialog">
      <SubscriptionSortSelect />
      <SubscriptionAttachmentItem item={item} />
      <SubscriptionColumnToggle />
      <Toolbar variant="ghost" />
      <Text>Filter</Text>
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
    </div>
  );
}
