import { useEffect, useState } from 'react';
import { PageBreadcrumbs } from '../../../layout/PageBreadcrumbs';
import { PageHeader } from '../../../layout/PageHeader';
import { FormField } from '../../../ui/FormField/FormField';
import { ConversationActivityPanel } from '../components/ConversationActivityPanel';
import { ConversationDetailHeader } from '../components/ConversationDetailHeader';
import { ConversationSidebar } from '../components/ConversationSidebar';
import { ConversationTabs } from '../components/ConversationTabs';
import { useConversations } from '../hooks/useConversations';

export default function ConversationEditPage() {
  const { data, isLoading, error } = useConversations();
  const items = data ?? [];
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('name');
  const [attempts, setAttempts] = useState(0);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    document.title = 'Conversation edit page';
  }, []);

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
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

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
  };

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  if (isLoading) {
    return <p className="loading">Loading…</p>;
  }
  if (error) {
    return <p role="alert">{error.message}</p>;
  }

  return (
    <div className="conversation-edit-page">
      <PageHeader title="Page header" />
      <PageBreadcrumbs />
      {items.map(item => (
        <ConversationSidebar key={item.id} item={item} />
      ))}
      <ConversationDetailHeader item={items[0]} />
      <ConversationActivityPanel items={items} />
      <ConversationTabs />
      <FormField size="small" />
      <button type="button" onClick={handleNextPage}>Next</button>
      <button type="button" onClick={handleRetry}>Retry ({attempts})</button>
      <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
      <dl className="details">
        <dt>Print 1</dt>
        <dd>export</dd>
        <dt>Apply 2</dt>
        <dd>print</dd>
        <dt>Clear 3</dt>
        <dd>share</dd>
        <dt>Send 4</dt>
        <dd>clear</dd>
        <dt>Download 5</dt>
        <dd>save</dd>
      </dl>
    </div>
  );
}
