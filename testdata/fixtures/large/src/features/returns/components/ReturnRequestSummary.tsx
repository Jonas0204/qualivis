import { useState } from 'react';
import { StatCard } from '../../../ui/StatCard/StatCard';
import type { ReturnRequest } from '../types';
import { ReturnRequestDateCell } from './cells/ReturnRequestDateCell';
import { ReturnRequestCommentItem } from './ReturnRequestCommentItem';
import { ReturnRequestSortSelect } from './ReturnRequestSortSelect';

type ReturnRequestSummaryProps = {
  item: ReturnRequest;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function ReturnRequestSummary({ item, onSelect, compact }: ReturnRequestSummaryProps) {
  const [attempts, setAttempts] = useState(0);

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  return (
    <article className="return-request-summary">
      <ReturnRequestCommentItem item={item} />
      <ReturnRequestDateCell value={item.id} />
      <ReturnRequestSortSelect />
      <StatCard />
      {renderEmpty()}
    </article>
  );
}
