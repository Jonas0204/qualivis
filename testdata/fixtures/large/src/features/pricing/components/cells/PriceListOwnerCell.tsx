import { type FormEvent, useState } from 'react';
import { Table } from '../../../../ui/Table/Table';
import { Text } from '../../../../ui/Text/Text';
import { PromotionLink } from '../../../promotions/components/PromotionLink';

type PriceListOwnerCellProps = {
  value: string;
};

export function PriceListOwnerCell({ value }: PriceListOwnerCellProps) {
  const [draft, setDraft] = useState('');
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
  };

  return (
    <span className="price-list-owner-cell">
      <Table />
      <Text>Details</Text>
      <PromotionLink label="Promotion link" />
      <button type="submit" onClick={handleSubmit}>Save</button>
      <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
    </span>
  );
}
