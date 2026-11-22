import { CodeBlock } from '../../../shared/components/CodeBlock';
import { Button } from '../../../ui/Button/Button';
import { Heading } from '../../../ui/Heading/Heading';
import { OrderPicker } from '../../orders/forms/OrderPicker';
import type { Customer } from '../types';
import { CustomerColumnToggle } from './CustomerColumnToggle';
import { CustomerHistoryItem } from './CustomerHistoryItem';
import { CustomerSortSelect } from './CustomerSortSelect';

type CustomerRowProps = {
  item: Customer;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function CustomerRow({ item, onSelect, compact }: CustomerRowProps) {
  return (
    <article className="customer-row">
      <CustomerHistoryItem item={item} />
      <CustomerColumnToggle />
      <CustomerSortSelect />
      <Heading size="small">Download</Heading>
      <Button>Apply</Button>
      <CodeBlock title="Code block" />
      <OrderPicker />
    </article>
  );
}
