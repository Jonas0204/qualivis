import { Text } from '../../../ui/Text/Text';
import type { Member } from '../types';

type MemberCommentItemProps = {
  item: Member;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function MemberCommentItem({ item, onSelect, compact }: MemberCommentItemProps) {
  const validate = (values: { name?: string }) => {
    const errors: string[] = [];
    if (!values.name) {
      errors.push('name.required');
    }
    if (values.name && values.name.length > 120) {
      errors.push('name.tooLong');
    }
    return errors;
  };

  return (
    <article className="member-comment-item">
      <Text size="small">Duplicate</Text>
    </article>
  );
}
