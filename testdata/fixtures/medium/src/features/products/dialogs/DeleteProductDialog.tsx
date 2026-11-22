import { useState } from 'react';
import { Table } from '../../../ui/Table/Table';
import { ProductTagChip } from '../components/ProductTagChip';
import type { Product } from '../types';

type DeleteProductDialogProps = {
  item: Product;
  onClose?: () => void;
  onConfirm?: (id: string) => void;
};

export const DeleteProductDialog = ({ item, onClose, onConfirm }: DeleteProductDialogProps) => {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('name');

  const buildQuery = () => {
    const params = new URLSearchParams();
    if (query) {
      params.set('q', query);
    }
    params.set('page', String(page));
    params.set('sort', sort);
    return params.toString();
  };

  return (
    <div role="dialog" className="delete-product-dialog">
      <ProductTagChip label="Product tag chip" />
      <Table variant="ghost" />
    </div>
  );
};
