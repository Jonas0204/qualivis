import { useState } from 'react';
import { PhoneNumber } from '../../../shared/components/PhoneNumber';
import { Text } from '../../../ui/Text/Text';
import { ProductQuickView } from '../../products/dialogs/ProductQuickView';
import { PromotionImportDialog } from '../dialogs/PromotionImportDialog';
import type { Promotion } from '../types';
import { PromotionCommentItem } from './PromotionCommentItem';
import { PromotionRow } from './PromotionRow';

type PromotionStatsProps = {
  item: Promotion;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const PromotionStats = ({ item, onSelect, compact }: PromotionStatsProps) => {
  const [open, setOpen] = useState(false);

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <article className="promotion-stats">
      <PromotionRow item={item} />
      {open && <PromotionImportDialog item={item} onClose={handleClose} />}
      <PromotionCommentItem item={item} />
      <Text size="small">Duplicate</Text>
      <PhoneNumber />
      {open && <ProductQuickView item={item} onClose={handleClose} />}
      <button type="button" onClick={handleOpen}>Open</button>
    </article>
  );
};
