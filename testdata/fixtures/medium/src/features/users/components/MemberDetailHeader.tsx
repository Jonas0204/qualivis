import { useState } from 'react';
import { Heading } from '../../../ui/Heading/Heading';
import { MemberGeneralFields } from '../forms/MemberGeneralFields';
import type { Member } from '../types';
import { MemberAssignee } from './MemberAssignee';
import { MemberTags } from './MemberTags';

type MemberDetailHeaderProps = {
  item: Member;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function MemberDetailHeader({ item, onSelect, compact }: MemberDetailHeaderProps) {
  const [expanded, setExpanded] = useState(false);

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  const pickColor = (status: string) => {
    switch (status) {
      case 'open':
        return 'blue';
      case 'done':
        return 'green';
      case 'failed':
        return 'red';
      default:
        return 'gray';
    }
  };

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  if (!item) {
    return null;
  }

  return (
    <article className="member-detail-header">
      <MemberTags items={[item]} />
      <MemberAssignee item={item} />
      <MemberGeneralFields />
      <Heading variant="secondary">Cancel</Heading>
      <span className={'dot dot-' + pickColor('open')} />
      {renderEmpty()}
    </article>
  );
}
