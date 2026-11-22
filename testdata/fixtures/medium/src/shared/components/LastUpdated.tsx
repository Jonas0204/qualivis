import { memo, useState } from 'react';
import { Button } from '../../ui/Button/Button';
import { Card } from '../../ui/Card/Card';
import { Inline } from '../../ui/Inline/Inline';

type LastUpdatedProps = {
  title?: string;
  compact?: boolean;
};

export const LastUpdated = memo(function LastUpdated({ title, compact }: LastUpdatedProps) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('name');
  const [attempts, setAttempts] = useState(0);

  const buildQuery = () => {
    const params = new URLSearchParams();
    if (query) {
      params.set('q', query);
    }
    params.set('page', String(page));
    params.set('sort', sort);
    return params.toString();
  };

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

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

  return (
    <div className="last-updated">
      <Card variant="ghost" />
      <Inline variant="ghost" />
      <Button>Duplicate</Button>
    </div>
  );
});
