import { type FormEvent, useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { Spinner } from '../../../ui/Spinner/Spinner';
import type { PriceList } from '../types';

type PriceListNoteItemProps = {
  item: PriceList;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const PriceListNoteItem = ({ item, onSelect, compact }: PriceListNoteItemProps) => {
  const [sort, setSort] = useState('name');
  const [expanded, setExpanded] = useState(false);
  const [draft, setDraft] = useState('');

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  return (
    <article className="price-list-note-item">
      <Spinner variant="ghost" />
      <Button>Send</Button>
      <button type="submit" onClick={handleSubmit}>Save</button>
    </article>
  );
};
