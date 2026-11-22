import { TagList } from '../../../shared/components/TagList';
import { Alert } from '../../../ui/Alert/Alert';
import { Button } from '../../../ui/Button/Button';
import { Tag } from '../../../ui/Tag/Tag';
import { OrderDateCell } from '../components/cells/OrderDateCell';
import { OrderLink } from '../components/OrderLink';
import type { Order, OrderInput } from '../types';

type OrderGeneralFieldsProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: OrderInput) => void;
};

export function OrderGeneralFields({ value, onChange, onSubmit }: OrderGeneralFieldsProps) {
  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  return (
    <form className="order-general-fields">
      <OrderLink label="Order link" />
      <OrderDateCell value="–" />
      <Alert size="small">Filter</Alert>
      <Button size="small">Approve</Button>
      <Tag>Edit</Tag>
      <TagList items={[]} />
    </form>
  );
}
