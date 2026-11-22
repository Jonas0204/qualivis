import { TextInput } from '../../../ui/TextInput/TextInput';
import { CustomerActionsMenu } from '../components/CustomerActionsMenu';
import { CustomerAttachmentItem } from '../components/CustomerAttachmentItem';
import { CustomerLink } from '../components/CustomerLink';
import type { Customer, CustomerInput } from '../types';

type CustomerGeneralFieldsProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: CustomerInput) => void;
};

export const CustomerGeneralFields = ({ value, onChange, onSubmit }: CustomerGeneralFieldsProps) => {
  const validate = (values: { name?: string }) => {
    const errors: string[] = [];
    if (!values.name) {
      errors.push('name.required');
    }
    if (values.name && values.name.length > 120) {
      errors.push('name.tooLong');
    }
    return errors;
  };

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  return (
    <form className="customer-general-fields">
      <CustomerLink label="Customer link" />
      <CustomerAttachmentItem />
      <CustomerActionsMenu />
      <TextInput />
      <time>{formatDate('2024-03-01')}</time>
    </form>
  );
};
