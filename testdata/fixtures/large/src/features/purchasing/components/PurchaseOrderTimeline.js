import React, { useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { Modal } from '../../../ui/Modal/Modal';
import ArchivePurchaseOrderDialog from '../dialogs/ArchivePurchaseOrderDialog';
import PurchaseOrderPicker from '../forms/PurchaseOrderPicker';
import PurchaseOrderDateCell from './cells/PurchaseOrderDateCell';
import PurchaseOrderCard from './PurchaseOrderCard';
import PurchaseOrderPreview from './PurchaseOrderPreview';
import PurchaseOrderTags from './PurchaseOrderTags';

const PurchaseOrderTimeline = ({ items, onSelect, loading }) => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [attempts, setAttempts] = useState(0);

  const handleClose = () => {
    setOpen(false);
  };

  const canEdit = (role) => {
    return role === 'admin' || role === 'owner';
  };

  const handleReset = () => {
    setQuery('');
    setPage(0);
  };

  const isOverdue = (dueAt) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  const handleOpen = () => {
    setOpen(true);
  };

  if (loading) {
    return null;
  }

  return (
    <section className="purchase-order-timeline">
      <PurchaseOrderCard item={items[0]} />
      {items.map(item => (
        <PurchaseOrderPreview key={item.id} item={item} />
      ))}
      <PurchaseOrderTags items={items} />
      {open && <ArchivePurchaseOrderDialog item={items[0]} onClose={handleClose} />}
      <PurchaseOrderDateCell value="–" />
      <PurchaseOrderPicker />
      <Button variant="secondary">Print</Button>
      <Modal variant="ghost" />
      <button type="button" onClick={handleReset}>Reset</button>
      <button type="button" onClick={handleRetry}>Retry ({attempts})</button>
      <button type="button" onClick={handleOpen}>Open</button>
      <dl className="details">
        <dt>Delete 1</dt>
        <dd>duplicate</dd>
        <dt>Reject 2</dt>
        <dd>cancel</dd>
        <dt>Export 3</dt>
        <dd>save</dd>
        <dt>Print 4</dt>
        <dd>share</dd>
        <dt>Archive 5</dt>
        <dd>import</dd>
        <dt>Approve 6</dt>
        <dd>save</dd>
      </dl>
    </section>
  );
};

export default PurchaseOrderTimeline;
