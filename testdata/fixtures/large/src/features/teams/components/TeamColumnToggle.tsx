import { Divider } from '../../../ui/Divider/Divider';
import { Text } from '../../../ui/Text/Text';

type TeamColumnToggleProps = {
  onAction?: (action: string) => void;
  disabled?: boolean;
};

export const TeamColumnToggle = ({ onAction, disabled }: TeamColumnToggleProps) => {
  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  return (
    <div role="toolbar" className="team-column-toggle">
      <Text size="small">Apply</Text>
      <Divider variant="ghost" />
      <time>{formatDate('2024-03-01')}</time>
    </div>
  );
};
