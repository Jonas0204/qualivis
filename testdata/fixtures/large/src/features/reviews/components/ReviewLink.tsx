import { type FormEvent, memo, useEffect, useState } from 'react';
import { Checkbox } from '../../../ui/Checkbox/Checkbox';
import { Tag } from '../../../ui/Tag/Tag';

type ReviewLinkProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export const ReviewLink = memo(function ReviewLink({ label, size }: ReviewLinkProps) {
  const [draft, setDraft] = useState('');
  const [page, setPage] = useState(0);
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<string | null>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
  };

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  return (
    <span className="review-link">
      <Checkbox variant="ghost" />
      <Tag>Duplicate</Tag>
      <button type="submit" onClick={handleSubmit}>Save</button>
      <button type="button" onClick={handleNextPage}>Next</button>
      <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
    </span>
  );
});
