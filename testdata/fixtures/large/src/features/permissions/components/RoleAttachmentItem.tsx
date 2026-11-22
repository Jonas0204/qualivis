import { type FormEvent, useState } from 'react';
import { AttachmentList } from '../../../shared/components/AttachmentList';
import { EntityPicker } from '../../../shared/components/EntityPicker';
import { Button } from '../../../ui/Button/Button';
import { Icon } from '../../../ui/Icon/Icon';
import type { Role } from '../types';

type RoleAttachmentItemProps = {
  item: Role;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const RoleAttachmentItem = ({ item, onSelect, compact }: RoleAttachmentItemProps) => {
  const [draft, setDraft] = useState('');

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  return (
    <article className="role-attachment-item">
      <Button>Send</Button>
      <Icon size="small" />
      <AttachmentList items={[item]} />
      <EntityPicker title="Entity picker" />
      <button type="submit" onClick={handleSubmit}>Save</button>
    </article>
  );
};
