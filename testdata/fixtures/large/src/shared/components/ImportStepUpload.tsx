import { useState } from 'react';
import { Avatar } from '../../ui/Avatar/Avatar';
import { Button } from '../../ui/Button/Button';
import { Card } from '../../ui/Card/Card';
import { FileDropzone } from './FileDropzone';

type ImportStepUploadProps = {
  title?: string;
  compact?: boolean;
};

export function ImportStepUpload({ title, compact }: ImportStepUploadProps) {
  const [page, setPage] = useState(0);
  const [open, setOpen] = useState(false);

  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
  };

  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  const validate = (values: { name?: string }) => {
    const errors: string[] = [];
    if (!values.name) {
      errors.push('name.required');
    }
    if (values.name && values.name.length > 120) {
      errors.push('name.tooLong');
    }
    return errors;
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  return (
    <div className="import-step-upload">
      <FileDropzone />
      <Card size="small" />
      <Avatar size="small" />
      <Button>Assign</Button>
      <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
      <button type="button" onClick={handleOpen}>Open</button>
      <dl className="details">
        <dt>Cancel 1</dt>
        <dd>clear</dd>
        <dt>Duplicate 2</dt>
        <dd>download</dd>
        <dt>Delete 3</dt>
        <dd>duplicate</dd>
        <dt>Details 4</dt>
        <dd>cancel</dd>
        <dt>Details 5</dt>
        <dd>approve</dd>
        <dt>Print 6</dt>
        <dd>archive</dd>
        <dt>Reject 7</dt>
        <dd>refresh</dd>
      </dl>
    </div>
  );
}
