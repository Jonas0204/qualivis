import { Tooltip } from '../../../ui/Tooltip/Tooltip';
import type { Member } from '../types';
import { MemberColumnToggle } from './MemberColumnToggle';

type MemberAttachmentsProps = {
  items: Member[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export const MemberAttachments = ({ items, onSelect, loading }: MemberAttachmentsProps) => {
  if (loading) {
    return null;
  }

  return (
    <section className="member-attachments">
      <MemberColumnToggle />
      <Tooltip>Approve</Tooltip>
    </section>
  );
};
