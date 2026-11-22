import { LoadingOverlay } from '../../../shared/components/LoadingOverlay';
import { Avatar } from '../../../ui/Avatar/Avatar';
import { Button } from '../../../ui/Button/Button';
import { SubscriptionAttachmentItem } from '../components/SubscriptionAttachmentItem';
import { SubscriptionMetaList } from '../components/SubscriptionMetaList';
import { SubscriptionTags } from '../components/SubscriptionTags';
import type { Subscription, SubscriptionInput } from '../types';

type SubscriptionFormProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: SubscriptionInput) => void;
};

export function SubscriptionForm({ value, onChange, onSubmit }: SubscriptionFormProps) {
  return (
    <form className="subscription-form">
      <SubscriptionMetaList />
      <SubscriptionTags items={[]} />
      <SubscriptionAttachmentItem />
      <Button>Cancel</Button>
      <Avatar size="small" />
      <LoadingOverlay />
    </form>
  );
}
