import { memo, useState } from 'react';
import { TableCell } from '../../../ui/TableCell/TableCell';
import type { Category } from '../types';

type CategoryAttachmentItemProps = {
  item: Category;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const CategoryAttachmentItem = memo(function CategoryAttachmentItem({ item, onSelect, compact }: CategoryAttachmentItemProps) {
  const [expanded, setExpanded] = useState(false);

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  return (
    <article className="category-attachment-item">
      <TableCell />
    </article>
  );
});
