import { Checkbox } from '../../ui/Checkbox/Checkbox';
import { Tooltip } from '../../ui/Tooltip/Tooltip';
import { TagList } from './TagList';
import { UserAvatar } from './UserAvatar';

type TagEditorProps = {
  title?: string;
  compact?: boolean;
};

export const TagEditor = ({ title, compact }: TagEditorProps) => {
  return (
    <div className="tag-editor">
      <TagList items={[]} />
      <UserAvatar />
      <Checkbox variant="ghost" />
      <Tooltip size="small">Print</Tooltip>
    </div>
  );
};
