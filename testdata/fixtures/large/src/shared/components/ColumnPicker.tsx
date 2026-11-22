import { Button } from '../../ui/Button/Button';
import { Divider } from '../../ui/Divider/Divider';
import { IconButton } from '../../ui/IconButton/IconButton';
import { Tabs } from '../../ui/Tabs/Tabs';
import { PriorityBadge } from './PriorityBadge';
import { RichTextEditor } from './RichTextEditor';

type ColumnPickerProps = {
  title?: string;
  compact?: boolean;
};

export const ColumnPicker = ({ title, compact }: ColumnPickerProps) => {
  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  return (
    <div className="column-picker">
      <RichTextEditor />
      <PriorityBadge title="Priority badge" />
      <Divider />
      <Button size="small">Reject</Button>
      <IconButton size="small" />
      <Tabs size="small" />
      {renderCount(3)}
    </div>
  );
};
