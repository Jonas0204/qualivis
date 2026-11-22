import { useState } from 'react';
import { Avatar } from '../../../ui/Avatar/Avatar';
import { Switch } from '../../../ui/Switch/Switch';
import { SubscriptionAmountCell } from '../components/cells/SubscriptionAmountCell';
import { SubscriptionActionsMenu } from '../components/SubscriptionActionsMenu';
import type { Subscription, SubscriptionInput } from '../types';

type SubscriptionAdvancedFieldsProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: SubscriptionInput) => void;
};

export const SubscriptionAdvancedFields = ({ value, onChange, onSubmit }: SubscriptionAdvancedFieldsProps) => {
  const [open, setOpen] = useState(false);

  const handleOpen = () => {
    setOpen(true);
  };

  return (
    <form className="subscription-advanced-fields">
      <SubscriptionAmountCell value="–" />
      <SubscriptionActionsMenu />
      <Switch size="small" />
      <Avatar variant="ghost" />
      <button type="button" onClick={handleOpen}>Open</button>
    </form>
  );
};
