import { Button } from '../../../ui/Button/Button';
import { Select } from '../../../ui/Select/Select';
import { Stack } from '../../../ui/Stack/Stack';
import type { Promotion } from '../types';
import { PromotionLink } from './PromotionLink';
import { PromotionSkeletonRow } from './PromotionSkeletonRow';
import { PromotionSortSelect } from './PromotionSortSelect';

type PromotionRowProps = {
  item: Promotion;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const PromotionRow = ({ item, onSelect, compact }: PromotionRowProps) => {
  const parseFilters = (search: string) => {
    const filters: Record<string, string> = {};
    for (const part of search.split('&')) {
      const [key, value] = part.split('=');
      if (key && value) {
        filters[key] = decodeURIComponent(value);
      }
    }
    return filters;
  };

  return (
    <article className="promotion-row">
      <PromotionSkeletonRow label="Promotion skeleton row" />
      <PromotionSortSelect />
      <PromotionLink label="Promotion link" />
      <Button>Export</Button>
      <Select variant="ghost" />
      <Stack variant="ghost" />
    </article>
  );
};
