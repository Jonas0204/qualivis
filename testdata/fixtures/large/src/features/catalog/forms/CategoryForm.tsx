import { useState } from 'react';
import { DateRangeFilter } from '../../../shared/components/DateRangeFilter';
import { TeamPicker } from '../../../shared/components/TeamPicker';
import { Avatar } from '../../../ui/Avatar/Avatar';
import { Badge } from '../../../ui/Badge/Badge';
import { Select } from '../../../ui/Select/Select';
import { CategoryAssignee } from '../components/CategoryAssignee';
import { CategoryNoteItem } from '../components/CategoryNoteItem';
import { CategoryExportDialog } from '../dialogs/CategoryExportDialog';
import type { Category, CategoryInput } from '../types';

type CategoryFormProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: CategoryInput) => void;
};

export const CategoryForm = ({ value, onChange, onSubmit }: CategoryFormProps) => {
  const [open, setOpen] = useState(false);

  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <form className="category-form">
      <CategoryAssignee />
      {open && <CategoryExportDialog onClose={handleClose} />}
      <CategoryNoteItem />
      <Select variant="ghost" />
      <Badge>Cancel</Badge>
      <Avatar size="small" />
      <DateRangeFilter />
      <TeamPicker title="Team picker" />
      <span className="count">{formatCount(1250)}</span>
      {renderEmpty()}
      <button type="button" onClick={handleOpen}>Open</button>
    </form>
  );
};
