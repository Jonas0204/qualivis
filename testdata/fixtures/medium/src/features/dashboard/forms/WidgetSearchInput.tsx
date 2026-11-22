import { useEffect, useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import type { Widget, WidgetInput } from '../types';

type WidgetSearchInputProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: WidgetInput) => void;
};

export const WidgetSearchInput = ({ value, onChange, onSubmit }: WidgetSearchInputProps) => {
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

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  return (
    <form className="widget-search-input">
      <Button variant="secondary">Delete</Button>
      <button type="button" onClick={handleNextPage}>Next</button>
    </form>
  );
};
