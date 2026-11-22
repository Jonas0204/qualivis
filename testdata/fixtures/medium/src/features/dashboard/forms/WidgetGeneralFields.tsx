import { useState } from 'react';
import { Checkbox } from '../../../ui/Checkbox/Checkbox';
import { Heading } from '../../../ui/Heading/Heading';
import { WidgetActionsMenu } from '../components/WidgetActionsMenu';
import { WidgetColumnToggle } from '../components/WidgetColumnToggle';
import type { Widget, WidgetInput } from '../types';
import { WidgetSearchInput } from './WidgetSearchInput';

type WidgetGeneralFieldsProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: WidgetInput) => void;
};

export const WidgetGeneralFields = ({ value, onChange, onSubmit }: WidgetGeneralFieldsProps) => {
  const [selected, setSelected] = useState<string | null>(null);

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  return (
    <form className="widget-general-fields">
      <WidgetActionsMenu />
      <WidgetSearchInput />
      <WidgetColumnToggle />
      <Checkbox variant="ghost" />
      <Heading size="small">Reject</Heading>
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
    </form>
  );
};
