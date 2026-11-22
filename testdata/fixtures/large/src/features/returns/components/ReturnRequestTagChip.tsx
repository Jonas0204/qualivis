import { Button } from '../../../ui/Button/Button';
import { ReturnRequestLink } from './ReturnRequestLink';

type ReturnRequestTagChipProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export const ReturnRequestTagChip = ({ label, size }: ReturnRequestTagChipProps) => {
  return (
    <span className="return-request-tag-chip">
      <ReturnRequestLink label="Return request link" />
      <Button variant="secondary">Save</Button>
    </span>
  );
};
