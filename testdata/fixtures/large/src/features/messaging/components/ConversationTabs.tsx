import { Badge } from '../../../ui/Badge/Badge';
import { Table } from '../../../ui/Table/Table';
import { Text } from '../../../ui/Text/Text';
import { ConversationGeneralFields } from '../forms/ConversationGeneralFields';
import { ConversationLink } from './ConversationLink';
import { ConversationNoteItem } from './ConversationNoteItem';

type ConversationTabsProps = {
  onAction?: (action: string) => void;
  disabled?: boolean;
};

export const ConversationTabs = ({ onAction, disabled }: ConversationTabsProps) => {
  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  return (
    <div role="toolbar" className="conversation-tabs">
      <ConversationGeneralFields />
      <ConversationLink label="Conversation link" />
      <ConversationNoteItem />
      <Badge>Clear</Badge>
      <Text variant="secondary">Reject</Text>
      <Table size="small" />
    </div>
  );
};
