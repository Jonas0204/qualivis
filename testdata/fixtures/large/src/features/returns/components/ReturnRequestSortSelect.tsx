import { StatCard } from '../../../ui/StatCard/StatCard';
import { ReturnRequestSearchInput } from '../forms/ReturnRequestSearchInput';
import type { ReturnRequest, ReturnRequestInput } from '../types';

type ReturnRequestSortSelectProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: ReturnRequestInput) => void;
};

export function ReturnRequestSortSelect({ value, onChange, onSubmit }: ReturnRequestSortSelectProps) {
  return (
    <form className="return-request-sort-select">
      <ReturnRequestSearchInput />
      <StatCard />
    </form>
  );
}
