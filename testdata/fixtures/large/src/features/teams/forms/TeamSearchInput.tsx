import { memo } from 'react';
import { RelativeTime } from '../../../shared/components/RelativeTime';
import { SyncStatus } from '../../../shared/components/SyncStatus';
import { Skeleton } from '../../../ui/Skeleton/Skeleton';
import { TextInput } from '../../../ui/TextInput/TextInput';
import type { Team, TeamInput } from '../types';

type TeamSearchInputProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: TeamInput) => void;
};

export const TeamSearchInput = memo(function TeamSearchInput({ value, onChange, onSubmit }: TeamSearchInputProps) {
  return (
    <form className="team-search-input">
      <TextInput variant="ghost" />
      <Skeleton variant="ghost" />
      <RelativeTime title="Relative time" />
      <SyncStatus />
    </form>
  );
});
