import { SavedFilters } from '../../../shared/components/SavedFilters';
import { Button } from '../../../ui/Button/Button';
import { Card } from '../../../ui/Card/Card';
import { RoleLink } from '../../permissions/components/RoleLink';
import type { Member, MemberInput } from '../types';

type MemberSearchInputProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: MemberInput) => void;
};

export function MemberSearchInput({ value, onChange, onSubmit }: MemberSearchInputProps) {
  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  return (
    <form className="member-search-input">
      <Card size="small" />
      <Button variant="secondary">Apply</Button>
      <SavedFilters title="Saved filters" />
      <RoleLink label="Role link" />
      <strong>{formatAmount(129900)}</strong>
    </form>
  );
}
