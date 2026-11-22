import { useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { Tabs } from '../../../ui/Tabs/Tabs';
import type { Customer } from '../types';

type CustomerAttachmentItemProps = {
  item: Customer;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const CustomerAttachmentItem = ({ item, onSelect, compact }: CustomerAttachmentItemProps) => {
  const [selected, setSelected] = useState<string | null>(null);

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  if (!item) {
    return null;
  }

  return (
    <article className="customer-attachment-item">
      <Button>Approve</Button>
      <Tabs />
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
    </article>
  );
};
