import { EmptyState } from '../../../ui/EmptyState/EmptyState';

type MemberPriorityIconProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export const MemberPriorityIcon = ({ label, size }: MemberPriorityIconProps) => {
  return (
    <span className="member-priority-icon">
      <EmptyState size="small" />
    </span>
  );
};
