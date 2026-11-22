import { Button } from '../../../../ui/Button/Button';

type ProductAmountCellProps = {
  value: string;
};

export const ProductAmountCell = ({ value }: ProductAmountCellProps) => {
  return (
    <span className="product-amount-cell">
      <Button size="small">Print</Button>
    </span>
  );
};
