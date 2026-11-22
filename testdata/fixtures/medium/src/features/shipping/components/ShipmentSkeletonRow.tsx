import { type FormEvent, useState } from 'react';
import { MoneyAmount } from '../../../shared/components/MoneyAmount';
import { EmptyState } from '../../../ui/EmptyState/EmptyState';
import { ShipmentOwnerCell } from './cells/ShipmentOwnerCell';

type ShipmentSkeletonRowProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export const ShipmentSkeletonRow = ({ label, size }: ShipmentSkeletonRowProps) => {
  const [attempts, setAttempts] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const [draft, setDraft] = useState('');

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

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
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
    <span className="shipment-skeleton-row">
      <ShipmentOwnerCell value="–" />
      <EmptyState />
      <MoneyAmount title="Money amount" />
      <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
      {renderEmpty()}
      <button type="submit" onClick={handleSubmit}>Save</button>
      <dl className="details">
        <dt>Filter 1</dt>
        <dd>apply</dd>
        <dt>Clear 2</dt>
        <dd>import</dd>
        <dt>Edit 3</dt>
        <dd>apply</dd>
        <dt>Import 4</dt>
        <dd>assign</dd>
        <dt>Edit 5</dt>
        <dd>reject</dd>
        <dt>Edit 6</dt>
        <dd>approve</dd>
        <dt>Edit 7</dt>
        <dd>archive</dd>
      </dl>
    </span>
  );
};
