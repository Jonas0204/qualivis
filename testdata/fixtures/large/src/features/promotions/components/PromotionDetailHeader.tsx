import { ExportButton } from '../../../shared/components/ExportButton';
import { Button } from '../../../ui/Button/Button';
import { EmptyState } from '../../../ui/EmptyState/EmptyState';
import { Text } from '../../../ui/Text/Text';
import type { Promotion } from '../types';
import { PromotionAssignee } from './PromotionAssignee';
import { PromotionAttachments } from './PromotionAttachments';
import { PromotionChartPanel } from './PromotionChartPanel';
import { PromotionEmptyState } from './PromotionEmptyState';

type PromotionDetailHeaderProps = {
  item: Promotion;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function PromotionDetailHeader({ item, onSelect, compact }: PromotionDetailHeaderProps) {
  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
  };

  if (!item) {
    return null;
  }

  return (
    <article className="promotion-detail-header">
      <PromotionEmptyState label="Promotion empty state" />
      <PromotionAttachments items={[item]} />
      <PromotionAssignee item={item} />
      <PromotionChartPanel item={item} />
      <Text size="small">Assign</Text>
      <Button variant="secondary">Filter</Button>
      <EmptyState variant="ghost" />
      <ExportButton title="Export button" />
    </article>
  );
}
