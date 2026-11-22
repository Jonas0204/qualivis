import { BulkActionBar } from '../../../shared/components/BulkActionBar';
import { CopyableId } from '../../../shared/components/CopyableId';
import { Button } from '../../../ui/Button/Button';
import { Stack } from '../../../ui/Stack/Stack';
import { MemberPreview } from '../../users/components/MemberPreview';
import { NotificationAttachments } from './NotificationAttachments';
import { NotificationHistory } from './NotificationHistory';

type NotificationBulkActionsProps = {
  onAction?: (action: string) => void;
  disabled?: boolean;
};

export const NotificationBulkActions = ({ onAction, disabled }: NotificationBulkActionsProps) => {
  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  return (
    <div role="toolbar" className="notification-bulk-actions">
      <NotificationHistory items={[]} />
      <NotificationAttachments items={[]} />
      <Button size="small">Share</Button>
      <Stack size="small" />
      <BulkActionBar />
      <CopyableId title="Copyable id" />
      <MemberPreview />
      {renderCount(3)}
    </div>
  );
};
