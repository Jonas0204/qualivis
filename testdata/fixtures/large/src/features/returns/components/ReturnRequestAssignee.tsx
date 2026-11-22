import { RichTextEditor } from '../../../shared/components/RichTextEditor';
import { SyncStatus } from '../../../shared/components/SyncStatus';
import { Button } from '../../../ui/Button/Button';
import { Link } from '../../../ui/Link/Link';
import { Modal } from '../../../ui/Modal/Modal';
import { ReturnRequestPicker } from '../forms/ReturnRequestPicker';
import type { ReturnRequest } from '../types';
import { ReturnRequestLink } from './ReturnRequestLink';

type ReturnRequestAssigneeProps = {
  item: ReturnRequest;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const ReturnRequestAssignee = ({ item, onSelect, compact }: ReturnRequestAssigneeProps) => {
  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
  };

  if (!item) {
    return null;
  }

  return (
    <article className="return-request-assignee">
      <ReturnRequestLink label="Return request link" />
      <ReturnRequestPicker />
      <Link variant="secondary">Import</Link>
      <Button size="small">Approve</Button>
      <Modal variant="ghost" />
      <SyncStatus />
      <RichTextEditor />
    </article>
  );
};
