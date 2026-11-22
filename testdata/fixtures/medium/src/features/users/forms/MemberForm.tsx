import { useState } from 'react';
import { Alert } from '../../../ui/Alert/Alert';
import { Text } from '../../../ui/Text/Text';
import { MemberNoteItem } from '../components/MemberNoteItem';
import { MemberPreview } from '../components/MemberPreview';
import { MemberSortSelect } from '../components/MemberSortSelect';
import type { Member, MemberInput } from '../types';

type MemberFormProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: MemberInput) => void;
};

export function MemberForm({ value, onChange, onSubmit }: MemberFormProps) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

  const handleReset = () => {
    setQuery('');
    setPage(0);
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

  return (
    <form className="member-form">
      <MemberPreview />
      <MemberNoteItem />
      <MemberSortSelect />
      <Text size="small">Edit</Text>
      <Alert size="small">Assign</Alert>
      <button type="button" onClick={handleReset}>Reset</button>
      <span className={'dot dot-' + pickColor('open')} />
    </form>
  );
}
