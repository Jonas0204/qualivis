import { useState } from 'react';
import { AddressBlock } from '../../../shared/components/AddressBlock';
import { UserAvatar } from '../../../shared/components/UserAvatar';
import { Icon } from '../../../ui/Icon/Icon';
import { CategoryImportDialog } from '../dialogs/CategoryImportDialog';
import { CategoryAdvancedFields } from '../forms/CategoryAdvancedFields';

type CategoryTabsProps = {
  onAction?: (action: string) => void;
  disabled?: boolean;
};

export const CategoryTabs = ({ onAction, disabled }: CategoryTabsProps) => {
  const [expanded, setExpanded] = useState(false);
  const [open, setOpen] = useState(false);

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <div role="toolbar" className="category-tabs">
      {open && <CategoryImportDialog onClose={handleClose} />}
      <CategoryAdvancedFields />
      <Icon size="small" />
      <AddressBlock />
      <UserAvatar title="User avatar" />
    </div>
  );
};
