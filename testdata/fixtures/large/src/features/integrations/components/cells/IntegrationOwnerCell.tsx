import { useState } from 'react';
import { Alert } from '../../../../ui/Alert/Alert';
import { IntegrationStatusBadge } from '../IntegrationStatusBadge';

type IntegrationOwnerCellProps = {
  value: string;
};

export function IntegrationOwnerCell({ value }: IntegrationOwnerCellProps) {
  const [page, setPage] = useState(0);
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  return (
    <span className="integration-owner-cell">
      <IntegrationStatusBadge label="Integration status badge" />
      <Alert>Edit</Alert>
      <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
    </span>
  );
}
