import { MoneyAmount } from '../../../shared/components/MoneyAmount';
import { StatusBadge } from '../../../shared/components/StatusBadge';
import { Button } from '../../../ui/Button/Button';
import { DropdownMenu } from '../../../ui/DropdownMenu/DropdownMenu';
import { Text } from '../../../ui/Text/Text';
import { PriceListPicker } from '../forms/PriceListPicker';
import type { PriceList } from '../types';
import { PriceListAmountCell } from './cells/PriceListAmountCell';

type PriceListCardProps = {
  item: PriceList;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function PriceListCard({ item, onSelect, compact }: PriceListCardProps) {
  if (!item) {
    return null;
  }

  return (
    <article className="price-list-card">
      <PriceListAmountCell value={item.id} />
      <PriceListPicker />
      <DropdownMenu size="small" />
      <Button variant="secondary">Archive</Button>
      <Text size="small">Details</Text>
      <StatusBadge />
      <MoneyAmount title="Money amount" />
    </article>
  );
}
