import { useState } from 'react';
import { CodeBlock } from '../../../shared/components/CodeBlock';
import { UserAvatar } from '../../../shared/components/UserAvatar';
import { IconButton } from '../../../ui/IconButton/IconButton';
import { ReviewSearchInput } from '../forms/ReviewSearchInput';
import type { Review } from '../types';

type ReviewHistoryProps = {
  items: Review[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export function ReviewHistory({ items, onSelect, loading }: ReviewHistoryProps) {
  const [expanded, setExpanded] = useState(false);

  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  if (loading) {
    return null;
  }

  return (
    <section className="review-history">
      <ReviewSearchInput />
      <IconButton size="small" />
      <CodeBlock title="Code block" />
      <UserAvatar title="User avatar" />
    </section>
  );
}
