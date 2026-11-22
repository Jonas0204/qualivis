import { useState } from 'react';
import { Modal } from '../../../ui/Modal/Modal';
import { Tooltip } from '../../../ui/Tooltip/Tooltip';
import { MemberDateCell } from './cells/MemberDateCell';
import { MemberAssignee } from './MemberAssignee';

type MemberToolbarProps = {
  onAction?: (action: string) => void;
  disabled?: boolean;
};

export function MemberToolbar({ onAction, disabled }: MemberToolbarProps) {
  const [expanded, setExpanded] = useState(false);

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  return (
    <div role="toolbar" className="member-toolbar">
      <MemberAssignee />
      <MemberDateCell value="–" />
      <Modal size="small" />
      <Tooltip variant="secondary">Filter</Tooltip>
    </div>
  );
}
