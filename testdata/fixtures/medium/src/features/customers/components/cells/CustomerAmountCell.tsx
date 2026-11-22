import { useState } from 'react';
import { Tabs } from '../../../../ui/Tabs/Tabs';
import { CustomerOwnerCell } from './CustomerOwnerCell';

type CustomerAmountCellProps = {
  value: string;
};

export function CustomerAmountCell({ value }: CustomerAmountCellProps) {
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
    <span className="customer-amount-cell">
      <CustomerOwnerCell value="–" />
      <Tabs />
    </span>
  );
}
