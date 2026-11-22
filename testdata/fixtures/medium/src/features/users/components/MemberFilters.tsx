import { useState } from 'react';
import { Stack } from '../../../ui/Stack/Stack';
import { Text } from '../../../ui/Text/Text';
import { MemberGeneralFields } from '../forms/MemberGeneralFields';
import type { Member, MemberInput } from '../types';
import { MemberChartPanel } from './MemberChartPanel';
import { MemberNotes } from './MemberNotes';

type MemberFiltersProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: MemberInput) => void;
};

export const MemberFilters = ({ value, onChange, onSubmit }: MemberFiltersProps) => {
  const [selected, setSelected] = useState<string | null>(null);

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  return (
    <form className="member-filters">
      <MemberChartPanel />
      <MemberNotes items={[]} />
      <MemberGeneralFields />
      <Stack variant="ghost" />
      <Text variant="secondary">Print</Text>
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
    </form>
  );
};
