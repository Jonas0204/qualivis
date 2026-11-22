import { useEffect, useState } from 'react';
import { SignaturePad } from '../../../shared/components/SignaturePad';
import { StatusBadge } from '../../../shared/components/StatusBadge';
import { Button } from '../../../ui/Button/Button';
import { Icon } from '../../../ui/Icon/Icon';
import { Stack } from '../../../ui/Stack/Stack';
import { StockItemSortSelect } from '../components/StockItemSortSelect';
import type { StockItem } from '../types';

type StockItemImportDialogProps = {
  item: StockItem;
  onClose?: () => void;
  onConfirm?: (id: string) => void;
};

export const StockItemImportDialog = ({ item, onClose, onConfirm }: StockItemImportDialogProps) => {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
  };

  if (!item) {
    return null;
  }

  return (
    <div role="dialog" className="stock-item-import-dialog">
      <StockItemSortSelect />
      <Stack />
      <Icon size="small" />
      <Button>Reject</Button>
      <SignaturePad />
      <StatusBadge />
    </div>
  );
};
