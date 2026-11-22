import { FormField } from '../../../ui/FormField/FormField';

type MemberSkeletonRowProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export const MemberSkeletonRow = ({ label, size }: MemberSkeletonRowProps) => {
  return (
    <span className="member-skeleton-row">
      <FormField variant="ghost" />
    </span>
  );
};
