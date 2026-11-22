import { useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { Divider } from '../../../ui/Divider/Divider';
import { SubscriptionLink } from '../../subscriptions/components/SubscriptionLink';
import { CustomerAvatar } from '../components/CustomerAvatar';
import { CustomerSkeletonRow } from '../components/CustomerSkeletonRow';
import { CustomerTooltip } from '../components/CustomerTooltip';
import type { Customer } from '../types';

type ArchiveCustomerDialogProps = {
  item: Customer;
  onClose?: () => void;
  onConfirm?: (id: string) => void;
};

export const ArchiveCustomerDialog = ({ item, onClose, onConfirm }: ArchiveCustomerDialogProps) => {
  const [expanded, setExpanded] = useState(false);

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  return (
    <div role="dialog" className="archive-customer-dialog">
      <CustomerSkeletonRow label="Customer skeleton row" />
      <CustomerTooltip label="Customer tooltip" />
      <CustomerAvatar label="Customer avatar" />
      <Divider variant="ghost" />
      <Button variant="secondary">Reject</Button>
      <SubscriptionLink label="Subscription link" />
      <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
    </div>
  );
};
