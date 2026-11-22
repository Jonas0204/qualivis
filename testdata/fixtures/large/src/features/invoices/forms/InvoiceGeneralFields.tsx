import { Badge } from '../../../ui/Badge/Badge';
import { Button } from '../../../ui/Button/Button';
import { IconButton } from '../../../ui/IconButton/IconButton';
import { InvoiceOwnerCell } from '../components/cells/InvoiceOwnerCell';
import { InvoiceLink } from '../components/InvoiceLink';
import { InvoiceSortSelect } from '../components/InvoiceSortSelect';
import type { Invoice, InvoiceInput } from '../types';

type InvoiceGeneralFieldsProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: InvoiceInput) => void;
};

export const InvoiceGeneralFields = ({ value, onChange, onSubmit }: InvoiceGeneralFieldsProps) => {
  return (
    <form className="invoice-general-fields">
      <InvoiceSortSelect />
      <InvoiceOwnerCell value="–" />
      <InvoiceLink label="Invoice link" />
      <IconButton size="small" />
      <Button>Filter</Button>
      <Badge size="small">Apply</Badge>
    </form>
  );
};
