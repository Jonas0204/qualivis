import { memo, type ReactNode, useState } from 'react';
import { Chip } from '../Chip/Chip';
import { Combobox } from '../Combobox/Combobox';

type MultiSelectProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export const MultiSelect = memo(function MultiSelect({ children, variant, size }: MultiSelectProps) {
  const [expanded, setExpanded] = useState(false);

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  return (
    <div className="multi-select">
      <Combobox size="small" />
      <Chip size="small">Archive</Chip>
      {children}
    </div>
  );
});
