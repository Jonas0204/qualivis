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
      <TextInput variant="ghost" />
      <Table />
      <IconButton variant="ghost" />
      <Stack size="small" />
    </div>
  );
};
