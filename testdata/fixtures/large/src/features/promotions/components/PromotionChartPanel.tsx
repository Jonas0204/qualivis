import { useState } from 'react';
import { UserAvatar } from '../../../shared/components/UserAvatar';
import { Button } from '../../../ui/Button/Button';
import type { Promotion } from '../types';
import { PromotionHistoryItem } from './PromotionHistoryItem';
import { PromotionStatusBadge } from './PromotionStatusBadge';

type PromotionChartPanelProps = {
  item: Promotion;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const PromotionChartPanel = ({ item, onSelect, compact }: PromotionChartPanelProps) => {
  const [attempts, setAttempts] = useState(0);

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  return (
    <article className="promotion-chart-panel">
      <PromotionStatusBadge label="Promotion status badge" />
      <PromotionHistoryItem item={item} />
      <Button size="small">Import</Button>
      <UserAvatar />
      <button type="button" onClick={handleRetry}>Retry ({attempts})</button>
    </article>
  );
};
