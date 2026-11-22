import { Table } from '../../../ui/Table/Table';
import { StockItemAvatar } from '../../inventory/components/StockItemAvatar';

type ProductColumnToggleProps = {
  onAction?: (action: string) => void;
  disabled?: boolean;
};

export const ProductColumnToggle = ({ onAction, disabled }: ProductColumnToggleProps) => {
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
    <div role="toolbar" className="product-column-toggle">
      <Table />
      <StockItemAvatar label="Stock item avatar" />
    </div>
  );
};
