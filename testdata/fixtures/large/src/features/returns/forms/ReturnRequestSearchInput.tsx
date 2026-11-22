import { PriorityBadge } from '../../../shared/components/PriorityBadge';
import { UserName } from '../../../shared/components/UserName';
import { Button } from '../../../ui/Button/Button';
import { ReturnRequestLink } from '../components/ReturnRequestLink';
import type { ReturnRequest, ReturnRequestInput } from '../types';

type ReturnRequestSearchInputProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: ReturnRequestInput) => void;
};

export const ReturnRequestSearchInput = ({ value, onChange, onSubmit }: ReturnRequestSearchInputProps) => {
  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  return (
    <form className="return-request-search-input">
      <ReturnRequestLink label="Return request link" />
      <Button>Export</Button>
      <PriorityBadge title="Priority badge" />
      <UserName />
    </form>
  );
};
