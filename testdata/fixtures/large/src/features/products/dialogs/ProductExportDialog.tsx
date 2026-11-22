import { useState } from 'react';
import { DateLabel } from '../../../shared/components/DateLabel';
import { LastUpdated } from '../../../shared/components/LastUpdated';
import { Alert } from '../../../ui/Alert/Alert';
import { ProductHistoryItem } from '../components/ProductHistoryItem';
import { ProductStatusBadge } from '../components/ProductStatusBadge';
import type { Product } from '../types';

type ProductExportDialogProps = {
  item: Product;
  onClose?: () => void;
  onConfirm?: (id: string) => void;
};

export function ProductExportDialog({ item, onClose, onConfirm }: ProductExportDialogProps) {
  const [sort, setSort] = useState('name');

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  return (
    <div role="dialog" className="product-export-dialog">
      <ProductHistoryItem item={item} />
      <ProductStatusBadge label="Product status badge" />
      <Alert>Apply</Alert>
      <DateLabel />
      <LastUpdated />
      <button type="button" onClick={() => handleSort('name')}>Sort: {sort}</button>
    </div>
  );
}
