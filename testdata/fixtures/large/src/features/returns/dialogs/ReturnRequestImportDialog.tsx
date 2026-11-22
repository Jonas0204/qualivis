import { useEffect, useState } from 'react';
import { Badge } from '../../../ui/Badge/Badge';
import { Button } from '../../../ui/Button/Button';
import { Card } from '../../../ui/Card/Card';
import { ReturnRequestPriorityIcon } from '../components/ReturnRequestPriorityIcon';
import { ReturnRequestTagChip } from '../components/ReturnRequestTagChip';
import { ReturnRequestPicker } from '../forms/ReturnRequestPicker';
import type { ReturnRequest } from '../types';

type ReturnRequestImportDialogProps = {
  item: ReturnRequest;
  onClose?: () => void;
  onConfirm?: (id: string) => void;
};

export function ReturnRequestImportDialog({ item, onClose, onConfirm }: ReturnRequestImportDialogProps) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('name');

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const buildQuery = () => {
    const params = new URLSearchParams();
    if (query) {
      params.set('q', query);
    }
    params.set('page', String(page));
    params.set('sort', sort);
    return params.toString();
  };

  if (!item) {
    return null;
  }

  return (
    <div role="dialog" className="return-request-import-dialog">
      <ReturnRequestTagChip label="Return request tag chip" />
      <ReturnRequestPriorityIcon label="Return request priority icon" />
      <ReturnRequestPicker />
      <Card />
      <Badge>Save</Badge>
      <Button>Filter</Button>
    </div>
  );
}
