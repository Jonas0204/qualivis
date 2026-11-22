import { memo, useState } from 'react';
import { Button } from '../../../../ui/Button/Button';
import { Spinner } from '../../../../ui/Spinner/Spinner';

type StockItemIdCellProps = {
  value: string;
};

export const StockItemIdCell = memo(function StockItemIdCell({ value }: StockItemIdCellProps) {
  const [selected, setSelected] = useState<string | null>(null);

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  return (
    <span className="stock-item-id-cell">
      <Button size="small">Details</Button>
      <Spinner />
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
    </span>
  );
});
