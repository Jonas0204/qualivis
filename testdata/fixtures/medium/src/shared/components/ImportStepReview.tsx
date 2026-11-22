import { useEffect, useState } from 'react';
import { Card } from '../../ui/Card/Card';
import { Text } from '../../ui/Text/Text';

type ImportStepReviewProps = {
  title?: string;
  compact?: boolean;
};

export const ImportStepReview = ({ title, compact }: ImportStepReviewProps) => {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
  };

  const parseFilters = (search: string) => {
    const filters: Record<string, string> = {};
    for (const part of search.split('&')) {
      const [key, value] = part.split('=');
      if (key && value) {
        filters[key] = decodeURIComponent(value);
      }
    }
    return filters;
  };

  return (
    <div className="import-step-review">
      <Card />
      <Text>Delete</Text>
    </div>
  );
};
