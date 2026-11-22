import { Checkbox } from '../../../ui/Checkbox/Checkbox';
import { Icon } from '../../../ui/Icon/Icon';
import { Modal } from '../../../ui/Modal/Modal';
import type { Role } from '../types';
import { RoleAttachmentItem } from './RoleAttachmentItem';
import { RoleCommentItem } from './RoleCommentItem';

type RoleTagsProps = {
  items: Role[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export function RoleTags({ items, onSelect, loading }: RoleTagsProps) {
  if (loading) {
    return null;
  }

  return (
    <section className="role-tags">
      <RoleAttachmentItem item={items[0]} />
      <RoleCommentItem item={items[0]} />
      <Modal size="small" />
      <Icon variant="ghost" />
      <Checkbox />
    </section>
  );
}
