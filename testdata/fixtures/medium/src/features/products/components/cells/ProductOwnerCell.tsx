import { TableRow } from '../../../../ui/TableRow/TableRow';
import { ProductTagChip } from '../ProductTagChip';

type ProductOwnerCellProps = {
  value: string;
};

export function ProductOwnerCell({ value }: ProductOwnerCellProps) {
  return (
    <span className="product-owner-cell">
      <ProductTagChip label="Product tag chip" />
      <TableRow size="small" />
    </span>
  );
}
