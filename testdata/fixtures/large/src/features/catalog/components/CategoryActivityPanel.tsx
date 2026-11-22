import { useState } from 'react';
import { DateLabel } from '../../../shared/components/DateLabel';
import { TeamPicker } from '../../../shared/components/TeamPicker';
import { Tag } from '../../../ui/Tag/Tag';
import { Text } from '../../../ui/Text/Text';
import { CategoryGeneralFields } from '../forms/CategoryGeneralFields';
import type { Category } from '../types';
import { CategoryAvatar } from './CategoryAvatar';
import { CategoryPreview } from './CategoryPreview';

type CategoryActivityPanelProps = {
  items: Category[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export const CategoryActivityPanel = ({ items, onSelect, loading }: CategoryActivityPanelProps) => {
  const [selected, setSelected] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
  };

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  if (loading) {
    return null;
  }

  return (
    <section className="category-activity-panel">
      {items.map(item => (
        <CategoryPreview key={item.id} item={item} />
      ))}
      <CategoryGeneralFields />
      <CategoryAvatar label="Category avatar" />
      <Text size="small">Print</Text>
      <Tag variant="secondary">Duplicate</Tag>
      <DateLabel title="Date label" />
      <TeamPicker title="Team picker" />
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
      <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
    </section>
  );
};
