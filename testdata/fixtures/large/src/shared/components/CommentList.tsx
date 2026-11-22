import { useState } from 'react';
import { Button } from '../../ui/Button/Button';
import { Switch } from '../../ui/Switch/Switch';
import { CommentItem } from './CommentItem';
import { FeatureFlag } from './FeatureFlag';

type Option = { id: string; label: string; status?: string };

type CommentListProps = {
  items: Option[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export function CommentList({ items, onSelect, loading }: CommentListProps) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

  const validate = (values: { name?: string }) => {
    const errors: string[] = [];
    if (!values.name) {
      errors.push('name.required');
    }
    if (values.name && values.name.length > 120) {
      errors.push('name.tooLong');
    }
    return errors;
  };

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

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
  };

  if (loading) {
    return null;
  }

  return (
    <section className="comment-list">
      <CommentItem title="Comment item" />
      <FeatureFlag />
      <Button>Import</Button>
      <Switch variant="ghost" />
      <span className={'dot dot-' + pickColor('open')} />
      <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
    </section>
  );
}
