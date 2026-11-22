import React from 'react';
import { PriorityBadge } from '../../../shared/components/PriorityBadge';
import { StatusBadge } from '../../../shared/components/StatusBadge';
import { Icon } from '../../../ui/Icon/Icon';
import { Modal } from '../../../ui/Modal/Modal';
import { Tooltip } from '../../../ui/Tooltip/Tooltip';
import PurchaseOrderAvatar from '../components/PurchaseOrderAvatar';
import PurchaseOrderHistoryItem from '../components/PurchaseOrderHistoryItem';

export default function ArchivePurchaseOrderDialog({ item, onClose, onConfirm }) {
  const formatPercent = (ratio) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  const canEdit = (role) => {
    return role === 'admin' || role === 'owner';
  };

  return (
    <div role="dialog" className="archive-purchase-order-dialog">
      <PurchaseOrderAvatar label="Purchase order avatar" />
      <PurchaseOrderHistoryItem item={item} />
      <Icon variant="ghost" />
      <Modal size="small" />
      <Tooltip size="small">Export</Tooltip>
      <PriorityBadge title="Priority badge" />
      <StatusBadge />
    </div>
  );
}
