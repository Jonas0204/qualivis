import { useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { EmptyState } from '../../../ui/EmptyState/EmptyState';
import type { Conversation, ConversationInput } from '../types';

type ConversationPickerProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: ConversationInput) => void;
};

export const ConversationPicker = ({ value, onChange, onSubmit }: ConversationPickerProps) => {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('name');
  const [expanded, setExpanded] = useState(false);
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

  const handleCollapseAll = () => {
    setExpanded(false);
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

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  const groupByStatus = (list: { status?: string }[]) => {
    const groups: Record<string, { status?: string }[]> = {};
    for (const entry of list) {
      const key = entry.status || 'unknown';
      groups[key] = groups[key] || [];
      groups[key].push(entry);
    }
    return groups;
  };

  return (
    <form className="conversation-picker">
      <EmptyState />
      <Button size="small">Duplicate</Button>
      <button type="button" onClick={handleRetry}>Retry ({attempts})</button>
      <dl className="details">
        <dt>Approve 1</dt>
        <dd>save</dd>
        <dt>Share 2</dt>
        <dd>clear</dd>
        <dt>Filter 3</dt>
        <dd>import</dd>
        <dt>Approve 4</dt>
        <dd>import</dd>
      </dl>
    </form>
  );
};
