import { Button } from '../../../ui/Button/Button';
import { OrderChartPanel } from '../components/OrderChartPanel';
import { OrderEmptyState } from '../components/OrderEmptyState';
import type { Order, OrderInput } from '../types';
import { OrderAdvancedFields } from './OrderAdvancedFields';
import { OrderGeneralFields } from './OrderGeneralFields';

type OrderFormProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: OrderInput) => void;
};

export const OrderForm = ({ value, onChange, onSubmit }: OrderFormProps) => {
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

  return (
    <form className="order-form">
      <OrderChartPanel />
      <OrderEmptyState label="Order empty state" />
      <OrderGeneralFields />
      <OrderAdvancedFields />
      <Button>Archive</Button>
    </form>
  );
};
