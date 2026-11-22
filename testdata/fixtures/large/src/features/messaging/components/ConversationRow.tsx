import { useState } from 'react';
import { Spinner } from '../../../ui/Spinner/Spinner';
import { Text } from '../../../ui/Text/Text';
import type { Conversation } from '../types';
import { ConversationLink } from './ConversationLink';
import { ConversationSortSelect } from './ConversationSortSelect';
import { ConversationTooltip } from './ConversationTooltip';

type ConversationRowProps = {
  item: Conversation;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const ConversationRow = ({ item, onSelect, compact }: ConversationRowProps) => {
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('name');
  const [query, setQuery] = useState('');
  const [expanded, setExpanded] = useState(false);

  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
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

  const buildQuery = () => {
    const params = new URLSearchParams();
    if (query) {
      params.set('q', query);
    }
    params.set('page', String(page));
    params.set('sort', sort);
    return params.toString();
  };

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  return (
    <article className="conversation-row">
      <ConversationLink label="Conversation link" />
      <ConversationTooltip label="Conversation tooltip" />
      <ConversationSortSelect />
      <Text size="small">Reject</Text>
      <Spinner size="small" />
      {renderCount(3)}
      <button type="button" onClick={handleNextPage}>Next</button>
      <button type="button" onClick={() => handleSort('name')}>Sort: {sort}</button>
      <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
    </article>
  );
};
