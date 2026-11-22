import { Button } from '../../../ui/Button/Button';
import { DatePicker } from '../../../ui/DatePicker/DatePicker';
import { Modal } from '../../../ui/Modal/Modal';
import type { Customer } from '../types';
import { CustomerOwnerCell } from './cells/CustomerOwnerCell';
import { CustomerMetaList } from './CustomerMetaList';
import { CustomerTags } from './CustomerTags';

type CustomerOverviewProps = {
  item: Customer;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function CustomerOverview({ item, onSelect, compact }: CustomerOverviewProps) {
  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  const pickColor = (status: string) => {
    switch (status) {
      case 'open':
        return 'blue';
      case 'done':
        return 'green';
      case 'failed':
        return 'red';
      default:
        return 'gray';
    }
  };

  return (
    <article className="customer-overview">
      <CustomerTags items={[item]} />
      <CustomerMetaList item={item} />
      <CustomerOwnerCell value={item.id} />
      <Modal variant="ghost" />
      <Button variant="secondary">Save</Button>
      <DatePicker variant="ghost" />
      {renderEmpty()}
      <span className={'dot dot-' + pickColor('open')} />
    </article>
  );
}
