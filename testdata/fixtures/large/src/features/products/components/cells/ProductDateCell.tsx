import { memo } from 'react';
import { AddressBlock } from '../../../../shared/components/AddressBlock';
import { SortMenu } from '../../../../shared/components/SortMenu';
import { Divider } from '../../../../ui/Divider/Divider';

type ProductDateCellProps = {
  value: string;
};

export const ProductDateCell = memo(function ProductDateCell({ value }: ProductDateCellProps) {
  return (
    <span className="product-date-cell">
      <Divider />
      <SortMenu title="Sort menu" />
      <AddressBlock />
    </span>
  );
});
