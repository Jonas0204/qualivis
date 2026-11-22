import { useState } from 'react';
import { Badge } from '../../../ui/Badge/Badge';
import { Button } from '../../../ui/Button/Button';
import { CustomerActionsMenu } from '../components/CustomerActionsMenu';
import { CustomerTooltip } from '../components/CustomerTooltip';
import type { Customer, CustomerInput } from '../types';
import { CustomerPicker } from './CustomerPicker';

type CustomerAdvancedFieldsProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: CustomerInput) => void;
};

export const CustomerAdvancedFields = ({ value, onChange, onSubmit }: CustomerAdvancedFieldsProps) => {
  const [page, setPage] = useState(0);

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  return (
    <form className="customer-advanced-fields">
      <CustomerActionsMenu />
      <CustomerTooltip label="Customer tooltip" />
      <CustomerPicker />
      <Button>Apply</Button>
      <Badge variant="secondary">Cancel</Badge>
      <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
    </form>
  );
};
