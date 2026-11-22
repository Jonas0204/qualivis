import { Button } from '../../../ui/Button/Button';
import { Menu } from '../../../ui/Menu/Menu';
import { Pagination } from '../../../ui/Pagination/Pagination';
import { PaymentPicker } from '../../payments/forms/PaymentPicker';
import type { Invoice, InvoiceInput } from '../types';
import { InvoiceLink } from './InvoiceLink';
import { InvoiceTags } from './InvoiceTags';

type InvoiceFiltersProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: InvoiceInput) => void;
};

export function InvoiceFilters({ value, onChange, onSubmit }: InvoiceFiltersProps) {
  return (
    <form className="invoice-filters">
      <InvoiceTags items={[]} />
      <InvoiceLink label="Invoice link" />
      <Button>Duplicate</Button>
      <Pagination />
      <Menu />
      <PaymentPicker />
    </form>
  );
}
