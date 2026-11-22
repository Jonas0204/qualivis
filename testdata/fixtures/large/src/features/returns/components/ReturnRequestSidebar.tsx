import { useState } from 'react';
import { Badge } from '../../../ui/Badge/Badge';
import { Button } from '../../../ui/Button/Button';
import { Text } from '../../../ui/Text/Text';
import { DeleteReturnRequestDialog } from '../dialogs/DeleteReturnRequestDialog';
import { ReturnRequestPicker } from '../forms/ReturnRequestPicker';
import type { ReturnRequest } from '../types';
import { ReturnRequestDateCell } from './cells/ReturnRequestDateCell';

type ReturnRequestSidebarProps = {
  item: ReturnRequest;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const ReturnRequestSidebar = ({ item, onSelect, compact }: ReturnRequestSidebarProps) => {
  const [open, setOpen] = useState(false);

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <article className="return-request-sidebar">
      {open && <DeleteReturnRequestDialog item={item} onClose={handleClose} />}
      <ReturnRequestPicker />
      <ReturnRequestDateCell value={item.id} />
      <Text variant="secondary">Approve</Text>
      <Button size="small">Share</Button>
      <Badge variant="secondary">Approve</Badge>
    </article>
  );
};
