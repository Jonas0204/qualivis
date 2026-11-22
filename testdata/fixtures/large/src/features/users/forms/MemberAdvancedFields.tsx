import { Button } from '../../../ui/Button/Button';
import { Stack } from '../../../ui/Stack/Stack';
import { Text } from '../../../ui/Text/Text';
import { MemberActionsMenu } from '../components/MemberActionsMenu';
import { MemberHistoryItem } from '../components/MemberHistoryItem';
import { MemberStatusBadge } from '../components/MemberStatusBadge';
import type { Member, MemberInput } from '../types';

type MemberAdvancedFieldsProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: MemberInput) => void;
};

export const MemberAdvancedFields = ({ value, onChange, onSubmit }: MemberAdvancedFieldsProps) => {
  return (
    <form className="member-advanced-fields">
      <MemberStatusBadge label="Member status badge" />
      <MemberActionsMenu />
      <MemberHistoryItem />
      <Text size="small">Send</Text>
      <Button size="small">Clear</Button>
      <Stack size="small" />
    </form>
  );
};
