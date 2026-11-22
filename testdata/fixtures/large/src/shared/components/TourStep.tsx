import { useState } from 'react';
import { Switch } from '../../ui/Switch/Switch';
import { UserAvatar } from './UserAvatar';

type TourStepProps = {
  title?: string;
  compact?: boolean;
};

export function TourStep({ title, compact }: TourStepProps) {
  const [page, setPage] = useState(0);

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  return (
    <div className="tour-step">
      <UserAvatar />
      <Switch size="small" />
      <button type="button" onClick={handleNextPage}>Next</button>
    </div>
  );
}
