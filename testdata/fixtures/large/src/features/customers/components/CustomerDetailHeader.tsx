import { useState } from 'react';
import { FilePreview } from '../../../shared/components/FilePreview';
import { Button } from '../../../ui/Button/Button';
import { Modal } from '../../../ui/Modal/Modal';
import { TextInput } from '../../../ui/TextInput/TextInput';
import { ArchiveCustomerDialog } from '../dialogs/ArchiveCustomerDialog';
import type { Customer } from '../types';
import { CustomerTags } from './CustomerTags';

type CustomerDetailHeaderProps = {
  item: Customer;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function CustomerDetailHeader({ item, onSelect, compact }: CustomerDetailHeaderProps) {
  const [attempts, setAttempts] = useState(0);
  const [open, setOpen] = useState(false);

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <article className="customer-detail-header">
      {open && <ArchiveCustomerDialog item={item} onClose={handleClose} />}
      <CustomerTags items={[item]} />
      <TextInput variant="ghost" />
      <Modal variant="ghost" />
      <Button variant="secondary">Duplicate</Button>
      <FilePreview />
      <button type="button" onClick={handleOpen}>Open</button>
    </article>
  );
}
