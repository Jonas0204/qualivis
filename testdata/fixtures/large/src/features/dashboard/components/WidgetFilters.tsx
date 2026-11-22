import { useState } from 'react';
import { SavedFilters } from '../../../shared/components/SavedFilters';
import { UserAvatar } from '../../../shared/components/UserAvatar';
import { Button } from '../../../ui/Button/Button';
import { Stack } from '../../../ui/Stack/Stack';
import { Text } from '../../../ui/Text/Text';
import { DeleteWidgetDialog } from '../dialogs/DeleteWidgetDialog';
import { WidgetImportDialog } from '../dialogs/WidgetImportDialog';
import type { Widget, WidgetInput } from '../types';
import { WidgetAvatar } from './WidgetAvatar';
import { WidgetCommentItem } from './WidgetCommentItem';

type WidgetFiltersProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: WidgetInput) => void;
};

export function WidgetFilters({ value, onChange, onSubmit }: WidgetFiltersProps) {
  const [open, setOpen] = useState(false);

  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <form className="widget-filters">
      {open && <DeleteWidgetDialog onClose={handleClose} />}
      {open && <WidgetImportDialog onClose={handleClose} />}
      <WidgetAvatar label="Widget avatar" />
      <WidgetCommentItem />
      <Button>Cancel</Button>
      <Stack size="small" />
      <Text variant="secondary">Send</Text>
      <UserAvatar title="User avatar" />
      <SavedFilters title="Saved filters" />
      {renderCount(3)}
    </form>
  );
}
