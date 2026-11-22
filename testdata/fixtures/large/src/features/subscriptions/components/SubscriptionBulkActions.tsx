import { Icon } from '../../../ui/Icon/Icon';
import { Text } from '../../../ui/Text/Text';
import { SubscriptionAttachments } from './SubscriptionAttachments';
import { SubscriptionHistoryItem } from './SubscriptionHistoryItem';
import { SubscriptionNotes } from './SubscriptionNotes';
import { SubscriptionSortSelect } from './SubscriptionSortSelect';

type SubscriptionBulkActionsProps = {
  onAction?: (action: string) => void;
  disabled?: boolean;
};

export const SubscriptionBulkActions = ({ onAction, disabled }: SubscriptionBulkActionsProps) => {
  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  return (
    <div role="toolbar" className="subscription-bulk-actions">
      <SubscriptionAttachments items={[]} />
      <SubscriptionNotes items={[]} />
      <SubscriptionSortSelect />
      <SubscriptionHistoryItem />
      <Text size="small">Delete</Text>
      <Icon />
      {renderCount(3)}
    </div>
  );
};
