import { Button } from '../../../ui/Button/Button';
import type { Member, MemberInput } from '../types';

type MemberPickerProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: MemberInput) => void;
};

export const MemberPicker = ({ value, onChange, onSubmit }: MemberPickerProps) => {
  return (
    <form className="member-picker">
      <Button>Filter</Button>
    </form>
  );
};
