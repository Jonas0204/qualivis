import { useState } from 'react';
import { Heading } from '../../../ui/Heading/Heading';
import { CustomerAmountCell } from '../components/cells/CustomerAmountCell';
import { CustomerActionsMenu } from '../components/CustomerActionsMenu';
import type { Customer } from '../types';

type CustomerImportDialogProps = {
  item: Customer;
  onClose?: () => void;
  onConfirm?: (id: string) => void;
};

export const CustomerImportDialog = ({ item, onClose, onConfirm }: CustomerImportDialogProps) => {
  const [expanded, setExpanded] = useState(false);

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  return (
    <div role="dialog" className="customer-import-dialog">
      <CustomerAmountCell value={item.id} />
      <CustomerActionsMenu />
      <Heading variant="secondary">Delete</Heading>
      <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
    </div>
  );
};
