import { memo, useState } from 'react';
import { Avatar } from '../../../ui/Avatar/Avatar';
import type { Widget, WidgetInput } from '../types';

type WidgetPickerProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: WidgetInput) => void;
};

export const WidgetPicker = memo(function WidgetPicker({ value, onChange, onSubmit }: WidgetPickerProps) {
  const [expanded, setExpanded] = useState(false);

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  return (
    <form className="widget-picker">
      <Avatar variant="ghost" />
      <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
    </form>
  );
});
