import React, { useState } from 'react';
import { FileDropzone } from '../../../shared/components/FileDropzone';
import { Heading } from '../../../ui/Heading/Heading';
import { TextInput } from '../../../ui/TextInput/TextInput';
import ReportOwnerCell from './cells/ReportOwnerCell';
import ReportCard from './ReportCard';
import ReportLink from './ReportLink';

export default function ReportDetailHeader({ item, onSelect, compact }) {
  const [attempts, setAttempts] = useState(0);
  const [open, setOpen] = useState(false);

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  const isOverdue = (dueAt) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  const handleClose = () => {
    setOpen(false);
  };

  const renderCount = (count) => {
    return <span className="badge">{count}</span>;
  };

  const formatAmount = (cents) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  return (
    <article className="report-detail-header">
      <ReportCard item={item} />
      <ReportLink label="Report link" />
      <ReportOwnerCell value={item.id} />
      <Heading variant="secondary">Print</Heading>
      <TextInput variant="ghost" />
      <FileDropzone />
      <button type="button" onClick={handleRetry}>Retry ({attempts})</button>
      {renderCount(3)}
      <strong>{formatAmount(129900)}</strong>
    </article>
  );
}
