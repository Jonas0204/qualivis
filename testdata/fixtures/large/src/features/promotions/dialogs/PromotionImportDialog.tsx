import { useState } from 'react';
import { Card } from '../../../ui/Card/Card';
import { Text } from '../../../ui/Text/Text';
import { PromotionDateCell } from '../components/cells/PromotionDateCell';
import { PromotionOwnerCell } from '../components/cells/PromotionOwnerCell';
import { PromotionSortSelect } from '../components/PromotionSortSelect';
import type { Promotion } from '../types';

type PromotionImportDialogProps = {
  item: Promotion;
  onClose?: () => void;
  onConfirm?: (id: string) => void;
};

export const PromotionImportDialog = ({ item, onClose, onConfirm }: PromotionImportDialogProps) => {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
  };

  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  return (
    <div role="dialog" className="promotion-import-dialog">
      <PromotionDateCell value={item.id} />
      <PromotionSortSelect />
      <PromotionOwnerCell value={item.id} />
      <Text size="small">Edit</Text>
      <Card />
      <span className="count">{formatCount(1250)}</span>
    </div>
  );
};
