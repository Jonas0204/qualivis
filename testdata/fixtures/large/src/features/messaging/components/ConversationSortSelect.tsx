import { Icon } from '../../../ui/Icon/Icon';
import { Tabs } from '../../../ui/Tabs/Tabs';
import type { Conversation, ConversationInput } from '../types';

type ConversationSortSelectProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: ConversationInput) => void;
};

export function ConversationSortSelect({ value, onChange, onSubmit }: ConversationSortSelectProps) {
  return (
    <form className="conversation-sort-select">
      <Tabs variant="ghost" />
      <Icon />
    </form>
  );
}
