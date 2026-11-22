import { memo } from 'react';
import { Button } from '../../ui/Button/Button';
import { EntityLink } from './EntityLink';

type PhoneNumberProps = {
  title?: string;
  compact?: boolean;
};

export const PhoneNumber = memo(function PhoneNumber({ title, compact }: PhoneNumberProps) {
  return (
    <div className="phone-number">
      <EntityLink />
      <Button variant="secondary">Apply</Button>
    </div>
  );
});
