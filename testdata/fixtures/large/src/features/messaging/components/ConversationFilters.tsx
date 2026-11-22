import { PrintButton } from '../../../shared/components/PrintButton';
import { Checkbox } from '../../../ui/Checkbox/Checkbox';
import { DropdownMenu } from '../../../ui/DropdownMenu/DropdownMenu';
import type { Conversation, ConversationInput } from '../types';
import { ConversationCard } from './ConversationCard';
import { ConversationPreview } from './ConversationPreview';
import { ConversationRow } from './ConversationRow';
import { ConversationSummary } from './ConversationSummary';

type ConversationFiltersProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: ConversationInput) => void;
};

export const ConversationFilters = ({ value, onChange, onSubmit }: ConversationFiltersProps) => {
  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  return (
    <form className="conversation-filters">
      <ConversationRow />
      <ConversationSummary />
      <ConversationCard />
      <ConversationPreview />
      <Checkbox />
      <DropdownMenu size="small" />
      <PrintButton title="Print button" />
    </form>
  );
};
