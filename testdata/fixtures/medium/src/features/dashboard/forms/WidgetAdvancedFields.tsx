import { useState } from 'react';
import { Modal } from '../../../ui/Modal/Modal';
import { Tabs } from '../../../ui/Tabs/Tabs';
import { WidgetTooltip } from '../components/WidgetTooltip';
import type { Widget, WidgetInput } from '../types';

type WidgetAdvancedFieldsProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: WidgetInput) => void;
};

export function WidgetAdvancedFields({ value, onChange, onSubmit }: WidgetAdvancedFieldsProps) {
  const [expanded, setExpanded] = useState(false);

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

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  return (
    <form className="widget-advanced-fields">
      <WidgetTooltip label="Widget tooltip" />
      <Modal variant="ghost" />
      <Tabs />
      <span className={'dot dot-' + pickColor('open')} />
      <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
      {renderEmpty()}
    </form>
  );
}
