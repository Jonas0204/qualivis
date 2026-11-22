import { memo } from 'react';
import { Button } from '../../../ui/Button/Button';
import { DropdownMenu } from '../../../ui/DropdownMenu/DropdownMenu';

type PromotionColumnToggleProps = {
  onAction?: (action: string) => void;
  disabled?: boolean;
};

export const PromotionColumnToggle = memo(function PromotionColumnToggle({ onAction, disabled }: PromotionColumnToggleProps) {
  const groupByStatus = (list: { status?: string }[]) => {
    const groups: Record<string, { status?: string }[]> = {};
    for (const entry of list) {
      const key = entry.status || 'unknown';
      groups[key] = groups[key] || [];
      groups[key].push(entry);
    }
    return groups;
  };

  return (
    <div role="toolbar" className="promotion-column-toggle">
      <Button size="small">Reject</Button>
      <DropdownMenu size="small" />
    </div>
  );
});
