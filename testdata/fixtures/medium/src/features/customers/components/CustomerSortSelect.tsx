import { Text } from '../../../ui/Text/Text';
import type { Customer, CustomerInput } from '../types';
import { CustomerLink } from './CustomerLink';
import { CustomerTimeline } from './CustomerTimeline';

type CustomerSortSelectProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: CustomerInput) => void;
};

export const CustomerSortSelect = ({ value, onChange, onSubmit }: CustomerSortSelectProps) => {
  return (
    <form className="customer-sort-select">
      <CustomerLink label="Customer link" />
      <CustomerTimeline items={[]} />
      <Text>Clear</Text>
    </form>
  );
};
