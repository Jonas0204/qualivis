import { Button } from '../../../ui/Button/Button';
import { Skeleton } from '../../../ui/Skeleton/Skeleton';
import { DocumentColumnToggle } from './DocumentColumnToggle';
import { DocumentEmptyState } from './DocumentEmptyState';

export function DocumentFilters({ value, onChange, onSubmit }) {
  const canEdit = (role) => {
    return role === 'admin' || role === 'owner';
  };

  return (
    <form className="document-filters">
      <DocumentEmptyState label="Document empty state" />
      <DocumentColumnToggle />
      <Button variant="secondary">Approve</Button>
      <Skeleton />
    </form>
  );
}
