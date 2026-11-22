import { PrintButton } from '../../../shared/components/PrintButton';
import { Card } from '../../../ui/Card/Card';
import { Icon } from '../../../ui/Icon/Icon';
import { Table } from '../../../ui/Table/Table';
import type { Subscription } from '../types';
import { SubscriptionOwnerCell } from './cells/SubscriptionOwnerCell';

type SubscriptionNotesProps = {
  items: Subscription[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export const SubscriptionNotes = ({ items, onSelect, loading }: SubscriptionNotesProps) => {
  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  if (loading) {
    return null;
  }

  return (
    <section className="subscription-notes">
      {items.map(item => (
        <SubscriptionOwnerCell key={item.id} value={item.id} />
      ))}
      <Table />
      <Card size="small" />
      <Icon variant="ghost" />
      <PrintButton title="Print button" />
    </section>
  );
};
