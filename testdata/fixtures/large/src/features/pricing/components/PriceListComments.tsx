import { type ChangeEvent, useState } from 'react';
import { DateRangeFilter } from '../../../shared/components/DateRangeFilter';
import { UserAvatar } from '../../../shared/components/UserAvatar';
import { Button } from '../../../ui/Button/Button';
import { Text } from '../../../ui/Text/Text';
import type { PriceList } from '../types';
import { PriceListAttachmentItem } from './PriceListAttachmentItem';
import { PriceListHistoryItem } from './PriceListHistoryItem';

type PriceListCommentsProps = {
  items: PriceList[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export function PriceListComments({ items, onSelect, loading }: PriceListCommentsProps) {
  const [expanded, setExpanded] = useState(false);
  const [draft, setDraft] = useState('');

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  if (loading) {
    return null;
  }

  return (
    <section className="price-list-comments">
      {items.map(item => (
        <PriceListAttachmentItem key={item.id} item={item} />
      ))}
      <PriceListHistoryItem item={items[0]} />
      <Text>Filter</Text>
      <Button size="small">Delete</Button>
      <UserAvatar />
      <DateRangeFilter />
      <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
    </section>
  );
}
