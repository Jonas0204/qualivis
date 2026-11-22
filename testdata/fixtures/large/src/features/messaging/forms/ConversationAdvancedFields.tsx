import { Button } from '../../../ui/Button/Button';
import { Inline } from '../../../ui/Inline/Inline';
import { Switch } from '../../../ui/Switch/Switch';
import { ConversationActionsMenu } from '../components/ConversationActionsMenu';
import { ConversationNoteItem } from '../components/ConversationNoteItem';
import { ConversationPriorityIcon } from '../components/ConversationPriorityIcon';
import type { Conversation, ConversationInput } from '../types';

type ConversationAdvancedFieldsProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: ConversationInput) => void;
};

export const ConversationAdvancedFields = ({ value, onChange, onSubmit }: ConversationAdvancedFieldsProps) => {
  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
  };

  return (
    <form className="conversation-advanced-fields">
      <ConversationPriorityIcon label="Conversation priority icon" />
      <ConversationActionsMenu />
      <ConversationNoteItem />
      <Button>Import</Button>
      <Inline variant="ghost" />
      <Switch variant="ghost" />
    </form>
  );
};
