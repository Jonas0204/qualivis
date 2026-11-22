import { useState } from 'react';
import { Link } from '../../../ui/Link/Link';
import { CustomerSortSelect } from './CustomerSortSelect';

type CustomerTooltipProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export const CustomerTooltip = ({ label, size }: CustomerTooltipProps) => {
  const [attempts, setAttempts] = useState(0);
  const [page, setPage] = useState(0);

  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
  };

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  return (
    <span className="customer-tooltip">
      <CustomerSortSelect />
      <Link size="small">Details</Link>
      <button type="button" onClick={handleRetry}>Retry ({attempts})</button>
      <button type="button" onClick={handleNextPage}>Next</button>
    </span>
  );
};
