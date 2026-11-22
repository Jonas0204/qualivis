import { useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { DatePicker } from '../../../ui/DatePicker/DatePicker';
import { CategoryAttachmentItem } from '../components/CategoryAttachmentItem';
import { CategorySortSelect } from '../components/CategorySortSelect';
import { CategoryIdCell } from '../components/cells/CategoryIdCell';
import type { Category } from '../types';

type DeleteCategoryDialogProps = {
  item: Category;
  onClose?: () => void;
  onConfirm?: (id: string) => void;
};

export const DeleteCategoryDialog = ({ item, onClose, onConfirm }: DeleteCategoryDialogProps) => {
  const [selected, setSelected] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('name');

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  const buildQuery = () => {
    const params = new URLSearchParams();
    if (query) {
      params.set('q', query);
    }
    params.set('page', String(page));
    params.set('sort', sort);
    return params.toString();
  };

  const parseFilters = (search: string) => {
    const filters: Record<string, string> = {};
    for (const part of search.split('&')) {
      const [key, value] = part.split('=');
      if (key && value) {
        filters[key] = decodeURIComponent(value);
      }
    }
    return filters;
  };

  return (
    <div role="dialog" className="delete-category-dialog">
      <CategoryAttachmentItem item={item} />
      <CategoryIdCell value={item.id} />
      <CategorySortSelect />
      <DatePicker />
      <Button>Duplicate</Button>
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
    </div>
  );
};
