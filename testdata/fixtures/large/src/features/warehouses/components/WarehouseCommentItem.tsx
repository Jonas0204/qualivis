import { useState } from 'react';
import { Stack } from '../../../ui/Stack/Stack';
import type { Warehouse } from '../types';
import { WarehouseAvatar } from './WarehouseAvatar';

type WarehouseCommentItemProps = {
  item: Warehouse;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function WarehouseCommentItem({ item, onSelect, compact }: WarehouseCommentItemProps) {
  const [expanded, setExpanded] = useState(false);

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  return (
    <article className="warehouse-comment-item">
      <WarehouseAvatar label="Warehouse avatar" />
      <Stack size="small" />
    </article>
  );
}
