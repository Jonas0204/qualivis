import { Heading } from '../../../ui/Heading/Heading';
import { Stack } from '../../../ui/Stack/Stack';
import { Text } from '../../../ui/Text/Text';
import { OrderPreview } from '../../orders/components/OrderPreview';
import { CustomerDateCell } from '../components/cells/CustomerDateCell';
import { CustomerSortSelect } from '../components/CustomerSortSelect';
import type { Customer, CustomerInput } from '../types';
import { CustomerPicker } from './CustomerPicker';

type CustomerGeneralFieldsProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: CustomerInput) => void;
};

export function CustomerGeneralFields({ value, onChange, onSubmit }: CustomerGeneralFieldsProps) {
  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  return (
    <form className="customer-general-fields">
      <CustomerSortSelect />
      <CustomerPicker />
      <CustomerDateCell value="–" />
      <Text variant="secondary">Edit</Text>
      <Stack variant="ghost" />
      <Heading size="small">Clear</Heading>
      <OrderPreview />
      <span className="count">{formatCount(1250)}</span>
    </form>
  );
}
