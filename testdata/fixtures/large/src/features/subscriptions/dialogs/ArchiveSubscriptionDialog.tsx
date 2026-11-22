import { RelativeTime } from '../../../shared/components/RelativeTime';
import { Button } from '../../../ui/Button/Button';
import { FormField } from '../../../ui/FormField/FormField';
import { SubscriptionPriorityIcon } from '../components/SubscriptionPriorityIcon';
import { SubscriptionSkeletonRow } from '../components/SubscriptionSkeletonRow';
import type { Subscription } from '../types';

type ArchiveSubscriptionDialogProps = {
  item: Subscription;
  onClose?: () => void;
  onConfirm?: (id: string) => void;
};

export const ArchiveSubscriptionDialog = ({ item, onClose, onConfirm }: ArchiveSubscriptionDialogProps) => {
  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  if (!item) {
    return null;
  }

  return (
    <div role="dialog" className="archive-subscription-dialog">
      <SubscriptionPriorityIcon label="Subscription priority icon" />
      <SubscriptionSkeletonRow label="Subscription skeleton row" />
      <FormField variant="ghost" />
      <Button>Import</Button>
      <RelativeTime title="Relative time" />
    </div>
  );
};
