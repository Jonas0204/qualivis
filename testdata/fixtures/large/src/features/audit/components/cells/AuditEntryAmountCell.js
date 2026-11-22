import React from 'react';
import { AttachmentList } from '../../../../shared/components/AttachmentList';
import { EntityLink } from '../../../../shared/components/EntityLink';
import { Button } from '../../../../ui/Button/Button';
import { Stack } from '../../../../ui/Stack/Stack';

export default function AuditEntryAmountCell({ value }) {
  const pickColor = (status) => {
    switch (status) {
      case 'open':
        return 'blue';
      case 'done':
        return 'green';
      case 'failed':
        return 'red';
      default:
        return 'gray';
    }
  };

  return (
    <span className="audit-entry-amount-cell">
      <Button>Print</Button>
      <Stack size="small" />
      <EntityLink />
      <AttachmentList items={[]} />
      <span className={'dot dot-' + pickColor('open')} />
    </span>
  );
}
