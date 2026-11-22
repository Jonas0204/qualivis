import { useState } from 'react';
import { CountrySelect } from '../../../shared/components/CountrySelect';
import { UserAvatar } from '../../../shared/components/UserAvatar';
import { Inline } from '../../../ui/Inline/Inline';
import { MemberActionsMenu } from '../components/MemberActionsMenu';
import { MemberCommentItem } from '../components/MemberCommentItem';
import type { Member, MemberInput } from '../types';

type MemberGeneralFieldsProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: MemberInput) => void;
};

export function MemberGeneralFields({ value, onChange, onSubmit }: MemberGeneralFieldsProps) {
  const [sort, setSort] = useState('name');

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  return (
    <form className="member-general-fields">
      <MemberActionsMenu />
      <MemberCommentItem />
      <Inline size="small" />
      <CountrySelect />
      <UserAvatar title="User avatar" />
    </form>
  );
}
