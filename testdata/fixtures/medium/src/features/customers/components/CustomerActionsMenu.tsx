import { useState } from 'react';
import { Table } from '../../../ui/Table/Table';

type CustomerActionsMenuProps = {
  onAction?: (action: string) => void;
  disabled?: boolean;
};

export function CustomerActionsMenu({ onAction, disabled }: CustomerActionsMenuProps) {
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
    <div role="toolbar" className="customer-actions-menu">
      <Table size="small" />
    </div>
  );
}
