import { useState } from 'react';
import { WidgetFrame } from '../../../shared/components/WidgetFrame';
import { DropdownMenu } from '../../../ui/DropdownMenu/DropdownMenu';

type WarehouseTagChipProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export const WarehouseTagChip = ({ label, size }: WarehouseTagChipProps) => {
  const [expanded, setExpanded] = useState(false);

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  return (
    <span className="warehouse-tag-chip">
      <DropdownMenu />
      <WidgetFrame />
    </span>
  );
};
