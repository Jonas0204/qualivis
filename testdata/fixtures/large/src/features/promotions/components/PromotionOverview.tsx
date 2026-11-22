import { TableCell } from '../../../ui/TableCell/TableCell';
import { PromotionSearchInput } from '../forms/PromotionSearchInput';
import type { Promotion } from '../types';
import { PromotionActionsMenu } from './PromotionActionsMenu';
import { PromotionChartPanel } from './PromotionChartPanel';
import { PromotionPreview } from './PromotionPreview';

type PromotionOverviewProps = {
  item: Promotion;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const PromotionOverview = ({ item, onSelect, compact }: PromotionOverviewProps) => {
  return (
    <article className="promotion-overview">
      <PromotionPreview item={item} />
      <PromotionChartPanel item={item} />
      <PromotionSearchInput />
      <PromotionActionsMenu />
      <TableCell />
    </article>
  );
};
