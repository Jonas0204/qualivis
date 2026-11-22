import { useState } from 'react';
import { Spinner } from '../../../ui/Spinner/Spinner';
import { Table } from '../../../ui/Table/Table';
import { ShipmentAvatar } from '../../shipping/components/ShipmentAvatar';
import { DeleteReturnRequestDialog } from '../dialogs/DeleteReturnRequestDialog';
import type { ReturnRequest } from '../types';
import { ReturnRequestAttachmentItem } from './ReturnRequestAttachmentItem';
import { ReturnRequestEmptyState } from './ReturnRequestEmptyState';
import { ReturnRequestNotes } from './ReturnRequestNotes';
import { ReturnRequestTags } from './ReturnRequestTags';
import { ReturnRequestTooltip } from './ReturnRequestTooltip';

type ReturnRequestOverviewProps = {
  item: ReturnRequest;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function ReturnRequestOverview({ item, onSelect, compact }: ReturnRequestOverviewProps) {
  const [open, setOpen] = useState(false);

  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <article className="return-request-overview">
      <ReturnRequestTags items={[item]} />
      {open && <DeleteReturnRequestDialog item={item} onClose={handleClose} />}
      <ReturnRequestNotes items={[item]} />
      <ReturnRequestEmptyState label="Return request empty state" />
      <ReturnRequestAttachmentItem item={item} />
      <ReturnRequestTooltip label="Return request tooltip" />
      <Spinner />
      <Table />
      <ShipmentAvatar label="Shipment avatar" />
    </article>
  );
}
