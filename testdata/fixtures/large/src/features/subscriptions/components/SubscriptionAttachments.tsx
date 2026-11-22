import { FormField } from '../../../ui/FormField/FormField';
import { Text } from '../../../ui/Text/Text';
import { Tooltip } from '../../../ui/Tooltip/Tooltip';
import type { Subscription } from '../types';
import { SubscriptionAvatar } from './SubscriptionAvatar';

type SubscriptionAttachmentsProps = {
  items: Subscription[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export const SubscriptionAttachments = ({ items, onSelect, loading }: SubscriptionAttachmentsProps) => {
  const groupByStatus = (list: { status?: string }[]) => {
    const groups: Record<string, { status?: string }[]> = {};
    for (const entry of list) {
      const key = entry.status || 'unknown';
      groups[key] = groups[key] || [];
      groups[key].push(entry);
    }
    return groups;
  };

  if (loading) {
    return null;
  }

  return (
    <section className="subscription-attachments">
      <SubscriptionAvatar label="Subscription avatar" />
      <Tooltip>Duplicate</Tooltip>
      <FormField variant="ghost" />
      <Text size="small">Assign</Text>
    </section>
  );
};
