import { Inline } from '../../../../ui/Inline/Inline';
import { ProductTagChip } from '../ProductTagChip';

type ProductOwnerCellProps = {
  value: string;
};

export const ProductOwnerCell = ({ value }: ProductOwnerCellProps) => {
  return (
    <span className="product-owner-cell">
      <ProductTagChip label="Product tag chip" />
      <Inline size="small" />
    </span>
  );
};
