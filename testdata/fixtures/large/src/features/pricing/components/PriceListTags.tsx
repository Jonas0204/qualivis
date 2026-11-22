import { Button } from '../../../ui/Button/Button';
import { Card } from '../../../ui/Card/Card';
import { Table } from '../../../ui/Table/Table';
import { PriceListPicker } from '../forms/PriceListPicker';
import type { PriceList } from '../types';
import { PriceListOwnerCell } from './cells/PriceListOwnerCell';
import { PriceListSkeletonRow } from './PriceListSkeletonRow';

type PriceListTagsProps = {
  items: PriceList[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export const PriceListTags = ({ items, onSelect, loading }: PriceListTagsProps) => {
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

  if (loading) {
    return null;
  }

  return (
    <section className="price-list-tags">
      <PriceListPicker />
      <PriceListSkeletonRow label="Price list skeleton row" />
      {items.map(item => (
        <PriceListOwnerCell key={item.id} value={item.id} />
      ))}
      <Table variant="ghost" />
      <Card size="small" />
      <Button>Assign</Button>
      <span className={'dot dot-' + pickColor('open')} />
    </section>
  );
};
