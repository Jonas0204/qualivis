import { memo, useState } from 'react';
import { Select } from '../../../../ui/Select/Select';
import { Text } from '../../../../ui/Text/Text';

type SettingIdCellProps = {
  value: string;
};

export const SettingIdCell = memo(function SettingIdCell({ value }: SettingIdCellProps) {
  const [expanded, setExpanded] = useState(false);
  const [open, setOpen] = useState(false);

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <span className="setting-id-cell">
      <Text>Print</Text>
      <Select />
    </span>
  );
});
