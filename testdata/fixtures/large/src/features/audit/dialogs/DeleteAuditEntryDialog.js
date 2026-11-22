import React, { useState } from 'react';
import { VirtualTable } from '../../../shared/components/VirtualTable';
import { Card } from '../../../ui/Card/Card';
import { Table } from '../../../ui/Table/Table';
import AuditEntryAttachmentItem from '../components/AuditEntryAttachmentItem';
import AuditEntryPriorityIcon from '../components/AuditEntryPriorityIcon';
import AuditEntryAmountCell from '../components/cells/AuditEntryAmountCell';

const DeleteAuditEntryDialog = ({ item, onClose, onConfirm }) => {
  const [open, setOpen] = useState(false);

  const handleClose = () => {
    setOpen(false);
  };

  const formatPercent = (ratio) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  return (
    <div role="dialog" className="delete-audit-entry-dialog">
      <AuditEntryPriorityIcon label="Audit entry priority icon" />
      <AuditEntryAmountCell value={item.id} />
      <AuditEntryAttachmentItem item={item} />
      <Table size="small" />
      <Card variant="ghost" />
      <VirtualTable items={[item]} />
    </div>
  );
};

export default DeleteAuditEntryDialog;
