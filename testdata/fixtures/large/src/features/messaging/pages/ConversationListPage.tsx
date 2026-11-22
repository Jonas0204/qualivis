import { useEffect, useState } from 'react';
import { PageBreadcrumbs } from '../../../layout/PageBreadcrumbs';
import { PageContent } from '../../../layout/PageContent';
import { PageHeader } from '../../../layout/PageHeader';
import { HelpTooltip } from '../../../shared/components/HelpTooltip';
import { IconButton } from '../../../ui/IconButton/IconButton';
import { ConversationDetailHeader } from '../components/ConversationDetailHeader';
import { ConversationTable } from '../components/ConversationTable';
import { ConversationTabs } from '../components/ConversationTabs';
import { ConversationAdvancedFields } from '../forms/ConversationAdvancedFields';
import { useConversations } from '../hooks/useConversations';

export default function ConversationListPage() {
  const { data, isLoading, error } = useConversations();
  const items = data ?? [];
  const [selected, setSelected] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('name');

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const handleSelect = (id: string) => {
    setSelected(id);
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

  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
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

  if (isLoading) {
    return <p className="loading">Loading…</p>;
  }
  if (error) {
    return <p role="alert">{error.message}</p>;
  }

  return (
    <div className="conversation-list-page">
      <PageContent>
        <PageHeader />
        <PageBreadcrumbs title="Page breadcrumbs" />
        {items.map(item => (
          <ConversationDetailHeader key={item.id} item={item} />
        ))}
        <ConversationTabs />
        <ConversationTable items={items} />
        <ConversationAdvancedFields />
        <IconButton />
        <HelpTooltip />
        <button type="button" onClick={() => handleSelect('first')}>Select</button>
        <span className="count">{formatCount(1250)}</span>
        <dl className="details">
          <dt>Send 1</dt>
          <dd>delete</dd>
          <dt>Clear 2</dt>
          <dd>filter</dd>
          <dt>Import 3</dt>
          <dd>archive</dd>
          <dt>Share 4</dt>
          <dd>save</dd>
          <dt>Send 5</dt>
          <dd>assign</dd>
          <dt>Download 6</dt>
          <dd>archive</dd>
        </dl>
      </PageContent>
    </div>
  );
}
