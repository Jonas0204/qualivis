import { useState } from 'react';
import { Checkbox } from '../../../ui/Checkbox/Checkbox';
import { Stack } from '../../../ui/Stack/Stack';
import { Tabs } from '../../../ui/Tabs/Tabs';
import { ReturnRequestExportDialog } from '../dialogs/ReturnRequestExportDialog';
import type { ReturnRequest } from '../types';
import { ReturnRequestCard } from './ReturnRequestCard';
import { ReturnRequestMetaList } from './ReturnRequestMetaList';
import { ReturnRequestPriorityIcon } from './ReturnRequestPriorityIcon';
import { ReturnRequestSkeletonRow } from './ReturnRequestSkeletonRow';
import { ReturnRequestTags } from './ReturnRequestTags';

type ReturnRequestStatsProps = {
  item: ReturnRequest;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const ReturnRequestStats = ({ item, onSelect, compact }: ReturnRequestStatsProps) => {
  const [open, setOpen] = useState(false);

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  if (!item) {
    return null;
  }

  return (
    <article className="return-request-stats">
      <ReturnRequestMetaList item={item} />
      {open && <ReturnRequestExportDialog item={item} onClose={handleClose} />}
      <ReturnRequestTags items={[item]} />
      <ReturnRequestCard item={item} />
      <ReturnRequestPriorityIcon label="Return request priority icon" />
      <ReturnRequestSkeletonRow label="Return request skeleton row" />
      <Checkbox variant="ghost" />
      <Tabs variant="ghost" />
      <Stack size="small" />
      <button type="button" onClick={handleOpen}>Open</button>
    </article>
  );
};
