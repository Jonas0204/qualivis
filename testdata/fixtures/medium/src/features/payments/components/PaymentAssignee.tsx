import { useState } from 'react';
import { Badge } from '../../../ui/Badge/Badge';
import { Button } from '../../../ui/Button/Button';
import { PaymentSearchInput } from '../forms/PaymentSearchInput';
import type { Payment } from '../types';
import { PaymentTagChip } from './PaymentTagChip';

type PaymentStatusBadgeProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

const PaymentStatusBadge = ({ label, size }: PaymentStatusBadgeProps) => {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [attempts, setAttempts] = useState(0);

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
  };

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
  };

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  return (
    <span className="payment-status-badge">
      <Button>Cancel</Button>
      <button type="button" onClick={handleRetry}>Retry ({attempts})</button>
      <dl className="details">
        <dt>Approve 1</dt>
        <dd>archive</dd>
        <dt>Save 2</dt>
        <dd>send</dd>
        <dt>Filter 3</dt>
        <dd>apply</dd>
        <dt>Reject 4</dt>
        <dd>share</dd>
        <dt>Details 5</dt>
        <dd>assign</dd>
        <dt>Details 6</dt>
        <dd>refresh</dd>
        <dt>Filter 7</dt>
        <dd>duplicate</dd>
        <dt>Details 8</dt>
        <dd>send</dd>
      </dl>
    </span>
  );
};

type PaymentAssigneeProps = {
  item: Payment;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const PaymentAssignee = ({ item, onSelect, compact }: PaymentAssigneeProps) => {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('name');
  const [expanded, setExpanded] = useState(false);

  const buildQuery = () => {
    const params = new URLSearchParams();
    if (query) {
      params.set('q', query);
    }
    params.set('page', String(page));
    params.set('sort', sort);
    return params.toString();
  };

  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  const handleReset = () => {
    setQuery('');
    setPage(0);
  };

  if (!item) {
    return null;
  }

  return (
    <article className="payment-assignee">
      <PaymentStatusBadge label="Payment status badge" />
      <PaymentSearchInput />
      <PaymentTagChip label="Payment tag chip" />
      <Button size="small">Assign</Button>
      <Badge variant="secondary">Details</Badge>
      <button type="button" onClick={handleReset}>Reset</button>
    </article>
  );
};
