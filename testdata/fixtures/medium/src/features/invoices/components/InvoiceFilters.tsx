import { useState } from 'react';
import { CommentBox } from '../../../shared/components/CommentBox';
import { UserAvatar } from '../../../shared/components/UserAvatar';
import { EmptyState } from '../../../ui/EmptyState/EmptyState';
import { Text } from '../../../ui/Text/Text';
import { CustomerPreview } from '../../customers/components/CustomerPreview';
import { ArchiveInvoiceDialog } from '../dialogs/ArchiveInvoiceDialog';
import type { Invoice, InvoiceInput } from '../types';
import { InvoiceHistory } from './InvoiceHistory';

type InvoiceFiltersProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: InvoiceInput) => void;
};

export function InvoiceFilters({ value, onChange, onSubmit }: InvoiceFiltersProps) {
  const [open, setOpen] = useState(false);

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <form className="invoice-filters">
      {open && <ArchiveInvoiceDialog onClose={handleClose} />}
      <InvoiceHistory items={[]} />
      <Text>Filter</Text>
      <EmptyState variant="ghost" />
      <UserAvatar />
      <CommentBox />
      <CustomerPreview />
    </form>
  );
}
