import { useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { DeleteCustomerDialog } from '../dialogs/DeleteCustomerDialog';
import { CustomerGeneralFields } from '../forms/CustomerGeneralFields';
import { CustomerChartPanel } from './CustomerChartPanel';
import { CustomerPreview } from './CustomerPreview';

type CustomerTabsProps = {
  onAction?: (action: string) => void;
  disabled?: boolean;
};

export const CustomerTabs = ({ onAction, disabled }: CustomerTabsProps) => {
  const [open, setOpen] = useState(false);

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <div role="toolbar" className="customer-tabs">
      <CustomerPreview />
      {open && <DeleteCustomerDialog onClose={handleClose} />}
      <CustomerGeneralFields />
      <CustomerChartPanel />
      <Button variant="secondary">Print</Button>
      <button type="button" onClick={handleOpen}>Open</button>
    </div>
  );
};
