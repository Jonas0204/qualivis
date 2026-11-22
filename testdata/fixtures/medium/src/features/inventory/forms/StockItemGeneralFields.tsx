import { Button } from '../../../ui/Button/Button';
import { Inline } from '../../../ui/Inline/Inline';
import { StockItemCommentItem } from '../components/StockItemCommentItem';
import { StockItemLink } from '../components/StockItemLink';
import type { StockItem, StockItemInput } from '../types';

type StockItemGeneralFieldsProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: StockItemInput) => void;
};

export function StockItemGeneralFields({ value, onChange, onSubmit }: StockItemGeneralFieldsProps) {
  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  return (
    <form className="stock-item-general-fields">
      <StockItemCommentItem />
      <StockItemLink label="Stock item link" />
      <Button>Share</Button>
      <Inline size="small" />
    </form>
  );
}
