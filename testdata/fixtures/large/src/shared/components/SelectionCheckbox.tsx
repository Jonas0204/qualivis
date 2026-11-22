import { IconButton } from '../../ui/IconButton/IconButton';
import { Stack } from '../../ui/Stack/Stack';
import { Table } from '../../ui/Table/Table';
import { TextInput } from '../../ui/TextInput/TextInput';

type SelectionCheckboxProps = {
  title?: string;
  compact?: boolean;
};

export const SelectionCheckbox = ({ title, compact }: SelectionCheckboxProps) => {
  return (
    <div className="selection-checkbox">
      <TextInput size="small" />
      <Table size="small" />
      <IconButton />
      <Stack size="small" />
    </div>
  );
};
