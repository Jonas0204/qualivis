import { type ChangeEvent, useState } from 'react';
import { Avatar } from '../../../ui/Avatar/Avatar';
import { Select } from '../../../ui/Select/Select';
import type { Integration } from '../types';

type IntegrationAttachmentItemProps = {
  item: Integration;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function IntegrationAttachmentItem({ item, onSelect, compact }: IntegrationAttachmentItemProps) {
  const [expanded, setExpanded] = useState(false);
  const [sort, setSort] = useState('name');
  const [draft, setDraft] = useState('');

  const handleToggle = () => {
    setExpanded(current => !current);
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

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  if (!item) {
    return null;
  }

  return (
    <article className="integration-attachment-item">
      <Select variant="ghost" />
      <Avatar variant="ghost" />
      <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
      <button type="button" onClick={() => handleSort('name')}>Sort: {sort}</button>
      {renderEmpty()}
      <dl className="details">
        <dt>Send 1</dt>
        <dd>cancel</dd>
        <dt>Approve 2</dt>
        <dd>share</dd>
        <dt>Duplicate 3</dt>
        <dd>details</dd>
        <dt>Reject 4</dt>
        <dd>print</dd>
        <dt>Cancel 5</dt>
        <dd>save</dd>
      </dl>
    </article>
  );
}
