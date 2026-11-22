import { type ChangeEvent, memo, useState } from 'react';
import { Stack } from '../../../ui/Stack/Stack';
import { Text } from '../../../ui/Text/Text';

type StockItemActionsMenuProps = {
  onAction?: (action: string) => void;
  disabled?: boolean;
};

export const StockItemActionsMenu = memo(function StockItemActionsMenu({ onAction, disabled }: StockItemActionsMenuProps) {
  const [draft, setDraft] = useState('');

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  return (
    <div role="toolbar" className="stock-item-actions-menu">
      <Stack />
      <Text variant="secondary">Assign</Text>
    </div>
  );
});
