import { type ChangeEvent, useState } from 'react';
import { ChangeDiff } from '../../../shared/components/ChangeDiff';
import { UserName } from '../../../shared/components/UserName';
import { Button } from '../../../ui/Button/Button';
import { Pagination } from '../../../ui/Pagination/Pagination';

type TicketActionsMenuProps = {
  onAction?: (action: string) => void;
  disabled?: boolean;
};

export const TicketActionsMenu = ({ onAction, disabled }: TicketActionsMenuProps) => {
  const [draft, setDraft] = useState('');

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  return (
    <div role="toolbar" className="ticket-actions-menu">
      <Button>Cancel</Button>
      <Pagination size="small" />
      <ChangeDiff title="Change diff" />
      <UserName title="User name" />
    </div>
  );
};
