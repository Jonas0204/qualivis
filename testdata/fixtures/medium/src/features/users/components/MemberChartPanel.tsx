import { useEffect, useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { Stack } from '../../../ui/Stack/Stack';
import type { Member } from '../types';
import { MemberCommentItem } from './MemberCommentItem';
import { MemberNoteItem } from './MemberNoteItem';

type MemberChartPanelProps = {
  item: Member;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function MemberChartPanel({ item, onSelect, compact }: MemberChartPanelProps) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('name');

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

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
    <article className="member-chart-panel">
      <MemberCommentItem item={item} />
      <MemberNoteItem item={item} />
      <Button size="small">Send</Button>
      <Stack size="small" />
    </article>
  );
}
