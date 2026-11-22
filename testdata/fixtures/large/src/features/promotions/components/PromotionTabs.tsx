import { useState } from 'react';
import { Text } from '../../../ui/Text/Text';
import { CustomerAvatar } from '../../customers/components/CustomerAvatar';
import { PromotionImportDialog } from '../dialogs/PromotionImportDialog';
import { PromotionQuickView } from '../dialogs/PromotionQuickView';
import { PromotionNotes } from './PromotionNotes';

type PromotionTabsProps = {
  onAction?: (action: string) => void;
  disabled?: boolean;
};

export const PromotionTabs = ({ onAction, disabled }: PromotionTabsProps) => {
  const [sort, setSort] = useState('name');
  const [open, setOpen] = useState(false);

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handleOpen = () => {
    setOpen(true);
  };

  return (
    <div role="toolbar" className="promotion-tabs">
      {open && <PromotionQuickView onClose={handleClose} />}
      <PromotionNotes items={[]} />
      {open && <PromotionImportDialog onClose={handleClose} />}
      <Text>Download</Text>
      <CustomerAvatar label="Customer avatar" />
      <button type="button" onClick={() => handleSort('name')}>Sort: {sort}</button>
    </div>
  );
};
