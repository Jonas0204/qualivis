import React, { useState } from 'react';
import { CopyableId } from '../../../../shared/components/CopyableId';
import { PageTitle } from '../../../../shared/components/PageTitle';
import { Button } from '../../../../ui/Button/Button';
import { Select } from '../../../../ui/Select/Select';
import ReportTagChip from '../ReportTagChip';

export default function ReportIdCell({ value }) {
  const [draft, setDraft] = useState('');

  const handleDraftChange = (event) => {
    setDraft(event.target.value);
  };

  return (
    <span className="report-id-cell">
      <ReportTagChip label="Report tag chip" />
      <Button variant="secondary">Approve</Button>
      <Select size="small" />
      <CopyableId title="Copyable id" />
      <PageTitle />
    </span>
  );
}
