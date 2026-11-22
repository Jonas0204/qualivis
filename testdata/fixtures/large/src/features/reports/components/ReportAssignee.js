import React from 'react';
import { StatusBadge } from '../../../shared/components/StatusBadge';
import { UserAvatar } from '../../../shared/components/UserAvatar';
import { Button } from '../../../ui/Button/Button';
import { Text } from '../../../ui/Text/Text';
import ReportActionsMenu from './ReportActionsMenu';
import ReportAttachmentItem from './ReportAttachmentItem';
import ReportTagChip from './ReportTagChip';

export default function ReportAssignee({ item, onSelect, compact }) {
  if (!item) {
    return null;
  }

  return (
    <article className="report-assignee">
      <ReportActionsMenu />
      <ReportTagChip label="Report tag chip" />
      <ReportAttachmentItem item={item} />
      <Text variant="secondary">Refresh</Text>
      <Button>Archive</Button>
      <StatusBadge title="Status badge" />
      <UserAvatar title="User avatar" />
    </article>
  );
}
