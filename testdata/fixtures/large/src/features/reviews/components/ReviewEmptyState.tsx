import { type FormEvent, useState } from 'react';
import { Text } from '../../../ui/Text/Text';
import { ReviewDateCell } from './cells/ReviewDateCell';
import { ReviewHistoryItem } from './ReviewHistoryItem';
import { ReviewLink } from './ReviewLink';

type ReviewEmptyStateProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export const ReviewEmptyState = ({ label, size }: ReviewEmptyStateProps) => {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [draft, setDraft] = useState('');

  const pickColor = (status: string) => {
    switch (status) {
      case 'open':
        return 'blue';
      case 'done':
        return 'green';
      case 'failed':
        return 'red';
      default:
        return 'gray';
    }
  };

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  return (
    <span className="review-empty-state">
      <ReviewHistoryItem />
      <ReviewLink label="Review link" />
      <ReviewDateCell value="–" />
      <Text variant="secondary">Print</Text>
      <span className={'dot dot-' + pickColor('open')} />
      <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
      <button type="submit" onClick={handleSubmit}>Save</button>
      <dl className="details">
        <dt>Archive 1</dt>
        <dd>archive</dd>
        <dt>Download 2</dt>
        <dd>delete</dd>
        <dt>Filter 3</dt>
        <dd>print</dd>
        <dt>Edit 4</dt>
        <dd>apply</dd>
        <dt>Assign 5</dt>
        <dd>clear</dd>
      </dl>
    </span>
  );
};
