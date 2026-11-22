import { useState } from 'react';
import { Pagination } from '../../../ui/Pagination/Pagination';
import { Tooltip } from '../../../ui/Tooltip/Tooltip';
import { ProductHistoryItem } from '../components/ProductHistoryItem';
import { ProductPriorityIcon } from '../components/ProductPriorityIcon';
import type { Product } from '../types';

type ProductImportDialogProps = {
  item: Product;
  onClose?: () => void;
  onConfirm?: (id: string) => void;
};

export const ProductImportDialog = ({ item, onClose, onConfirm }: ProductImportDialogProps) => {
  const [open, setOpen] = useState(false);
  const [page, setPage] = useState(0);

  const handleOpen = () => {
    setOpen(true);
  };

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  if (!item) {
    return null;
  }

  return (
    <div role="dialog" className="product-import-dialog">
      <ProductHistoryItem item={item} />
      <ProductPriorityIcon label="Product priority icon" />
      <Tooltip>Send</Tooltip>
      <Pagination variant="ghost" />
      <button type="button" onClick={handleOpen}>Open</button>
      <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
    </div>
  );
};
