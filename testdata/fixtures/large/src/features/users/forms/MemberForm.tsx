import { useState } from 'react';
import { KeyValueList } from '../../../ui/KeyValueList/KeyValueList';
import { Switch } from '../../../ui/Switch/Switch';
import { Tooltip } from '../../../ui/Tooltip/Tooltip';
import { MemberRow } from '../components/MemberRow';
import { MemberTooltip } from '../components/MemberTooltip';
import { MemberImportDialog } from '../dialogs/MemberImportDialog';
import { MemberQuickView } from '../dialogs/MemberQuickView';
import type { Member, MemberInput } from '../types';

type MemberFormProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: MemberInput) => void;
};

export const MemberForm = ({ value, onChange, onSubmit }: MemberFormProps) => {
  const [open, setOpen] = useState(false);

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <form className="member-form">
      {open && <MemberImportDialog onClose={handleClose} />}
      <MemberRow />
      {open && <MemberQuickView onClose={handleClose} />}
      <MemberTooltip label="Member tooltip" />
      <Switch variant="ghost" />
      <KeyValueList size="small" />
      <Tooltip variant="secondary">Share</Tooltip>
      <button type="button" onClick={handleOpen}>Open</button>
    </form>
  );
};
