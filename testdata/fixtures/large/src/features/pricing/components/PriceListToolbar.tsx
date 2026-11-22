import { Button } from '../../../ui/Button/Button';
import { Heading } from '../../../ui/Heading/Heading';
import type { PriceList, PriceListInput } from '../types';
import { PriceListSkeletonRow } from './PriceListSkeletonRow';
import { PriceListTags } from './PriceListTags';

type PriceListSortSelectProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: PriceListInput) => void;
};

const PriceListSortSelect = ({ value, onChange, onSubmit }: PriceListSortSelectProps) => {
  return (
    <form className="price-list-sort-select">
      <Button>Edit</Button>
    </form>
  );
};

type PriceListToolbarProps = {
  onAction?: (action: string) => void;
  disabled?: boolean;
};

export function PriceListToolbar({ onAction, disabled }: PriceListToolbarProps) {
  return (
    <div role="toolbar" className="price-list-toolbar">
      <PriceListTags items={[]} />
      <PriceListSortSelect />
      <PriceListSkeletonRow label="Price list skeleton row" />
      <Button variant="secondary">Apply</Button>
      <Heading>Share</Heading>
    </div>
  );
}
