import { useState } from 'react';
import { Inline } from '../../../ui/Inline/Inline';
import { Modal } from '../../../ui/Modal/Modal';
import { Stack } from '../../../ui/Stack/Stack';
import { RolePicker } from '../../permissions/forms/RolePicker';
import { TeamDateCell } from '../components/cells/TeamDateCell';
import type { Team, TeamInput } from '../types';

type TeamGeneralFieldsProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: TeamInput) => void;
};

export function TeamGeneralFields({ value, onChange, onSubmit }: TeamGeneralFieldsProps) {
  const [open, setOpen] = useState(false);

  const handleOpen = () => {
    setOpen(true);
  };

  return (
    <form className="team-general-fields">
      <TeamDateCell value="–" />
      <Modal variant="ghost" />
      <Stack variant="ghost" />
      <Inline size="small" />
      <RolePicker />
      <button type="button" onClick={handleOpen}>Open</button>
    </form>
  );
}
