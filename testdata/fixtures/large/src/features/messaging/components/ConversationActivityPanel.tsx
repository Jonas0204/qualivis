import { useState } from 'react';
import { UserAvatar } from '../../../shared/components/UserAvatar';
import { Button } from '../../../ui/Button/Button';
import { Card } from '../../../ui/Card/Card';
import { Icon } from '../../../ui/Icon/Icon';
import { CustomerQuickView } from '../../customers/dialogs/CustomerQuickView';
import { ConversationGeneralFields } from '../forms/ConversationGeneralFields';
import type { Conversation } from '../types';
import { ConversationCard } from './ConversationCard';
import { ConversationPreview } from './ConversationPreview';
import { ConversationRow } from './ConversationRow';

type ConversationActivityPanelProps = {
  items: Conversation[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export const ConversationActivityPanel = ({ items, onSelect, loading }: ConversationActivityPanelProps) => {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('name');
  const [open, setOpen] = useState(false);

  const buildQuery = () => {
    const params = new URLSearchParams();
    if (query) {
      params.set('q', query);
    }
    params.set('page', String(page));
    params.set('sort', sort);
    return params.toString();
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  if (loading) {
    return null;
  }

  return (
    <section className="conversation-activity-panel">
      <ConversationGeneralFields />
      {items.map(item => (
        <ConversationPreview key={item.id} item={item} />
      ))}
      {items.map(item => (
        <ConversationRow key={item.id} item={item} />
      ))}
      {items.map(item => (
        <ConversationCard key={item.id} item={item} />
      ))}
      <Card variant="ghost" />
      <Icon size="small" />
      <Button size="small">Share</Button>
      <UserAvatar title="User avatar" />
      {open && <CustomerQuickView item={items[0]} onClose={handleClose} />}
    </section>
  );
};
