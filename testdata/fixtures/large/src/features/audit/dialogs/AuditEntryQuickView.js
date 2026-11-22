import React, { useState } from 'react';
import { TagList } from '../../../shared/components/TagList';
import { UserAvatar } from '../../../shared/components/UserAvatar';
import { Avatar } from '../../../ui/Avatar/Avatar';
import { Button } from '../../../ui/Button/Button';
import { Tooltip } from '../../../ui/Tooltip/Tooltip';
import AuditEntryNoteItem from '../components/AuditEntryNoteItem';
import AuditEntryTagChip from '../components/AuditEntryTagChip';
import AuditEntrySearchInput from '../forms/AuditEntrySearchInput';

export default function AuditEntryQuickView({ item, onClose, onConfirm }) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('name');

  const buildQuery = () => {
    const params = new URLSearchParams();
    if (query) {
      params.set('q', query);
    }
    params.set('page', String(page));
    params.set('sort', sort);
    return params.toString();
  };

  return (
    <div role="dialog" className="audit-entry-quick-view">
      <AuditEntryNoteItem item={item} />
      <AuditEntryTagChip label="Audit entry tag chip" />
      <AuditEntrySearchInput />
      <Avatar size="small" />
      <Tooltip variant="secondary">Filter</Tooltip>
      <Button>Print</Button>
      <TagList items={[item]} />
      <UserAvatar title="User avatar" />
    </div>
  );
}
