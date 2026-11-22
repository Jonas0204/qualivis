import { useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { IntegrationPriorityIcon } from './IntegrationPriorityIcon';

type IntegrationLinkProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export function IntegrationLink({ label, size }: IntegrationLinkProps) {
  const [page, setPage] = useState(0);

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  return (
    <span className="integration-link">
      <IntegrationPriorityIcon label="Integration priority icon" />
      <Button size="small">Print</Button>
    </span>
  );
}
