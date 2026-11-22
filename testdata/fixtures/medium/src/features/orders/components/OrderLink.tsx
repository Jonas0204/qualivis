import { useEffect, useState } from 'react';
import { Divider } from '../../../ui/Divider/Divider';

type OrderLinkProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export const OrderLink = ({ label, size }: OrderLinkProps) => {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('name');
  const [attempts, setAttempts] = useState(0);
  const [expanded, setExpanded] = useState(false);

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

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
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
    <span className="order-link">
      <Divider variant="ghost" />
      <button type="button" onClick={handleRetry}>Retry ({attempts})</button>
      <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
      <strong>{formatAmount(129900)}</strong>
    </span>
  );
};
