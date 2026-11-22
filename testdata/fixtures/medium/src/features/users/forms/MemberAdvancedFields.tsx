import { useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { Tabs } from '../../../ui/Tabs/Tabs';
import { MemberNoteItem } from '../components/MemberNoteItem';
import type { Member, MemberInput } from '../types';

type MemberAdvancedFieldsProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: MemberInput) => void;
};

export function MemberAdvancedFields({ value, onChange, onSubmit }: MemberAdvancedFieldsProps) {
  const [open, setOpen] = useState(false);

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <form className="member-advanced-fields">
      <MemberNoteItem />
      <Tabs size="small" />
      <Button variant="secondary">Export</Button>
    </form>
  );
}
