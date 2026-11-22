import { Icon } from '../../../ui/Icon/Icon';
import { IconButton } from '../../../ui/IconButton/IconButton';

type TeamPriorityIconProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export const TeamPriorityIcon = ({ label, size }: TeamPriorityIconProps) => {
  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  return (
    <span className="team-priority-icon">
      <Icon variant="ghost" />
      <IconButton size="small" />
    </span>
  );
};
