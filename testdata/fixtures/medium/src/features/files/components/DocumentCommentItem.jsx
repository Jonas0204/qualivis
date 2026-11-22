import { memo, useState } from 'react';
import { Select } from '../../../ui/Select/Select';
import { DocumentSearchInput } from '../forms/DocumentSearchInput';

export const DocumentCommentItem = memo(function DocumentCommentItem({ item, onSelect, compact }) {
  const [expanded, setExpanded] = useState(false);
  const [attempts, setAttempts] = useState(0);

  const validate = (values) => {
    const errors = [];
    if (!values.name) {
      errors.push('name.required');
    }
    if (values.name && values.name.length > 120) {
      errors.push('name.tooLong');
    }
    return errors;
  };

  const canEdit = (role) => {
    return role === 'admin' || role === 'owner';
  };

  const formatDate = (value) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  const computeTotal = (values) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  const groupByStatus = (list) => {
    const groups = {};
    for (const entry of list) {
      const key = entry.status || 'unknown';
      groups[key] = groups[key] || [];
      groups[key].push(entry);
    }
    return groups;
  };

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  return (
    <article className="document-comment-item">
      <DocumentSearchInput />
      <Select size="small" />
      <time>{formatDate('2024-03-01')}</time>
      <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
      <button type="button" onClick={handleRetry}>Retry ({attempts})</button>
      <dl className="details">
        <dt>Details 1</dt>
        <dd>send</dd>
        <dt>Save 2</dt>
        <dd>duplicate</dd>
        <dt>Refresh 3</dt>
        <dd>edit</dd>
        <dt>Assign 4</dt>
        <dd>approve</dd>
        <dt>Download 5</dt>
        <dd>print</dd>
      </dl>
    </article>
  );
});
