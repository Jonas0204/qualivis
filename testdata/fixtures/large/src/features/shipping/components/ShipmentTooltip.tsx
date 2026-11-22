import { type FormEvent, memo, useState } from 'react';
import { Icon } from '../../../ui/Icon/Icon';
import { Table } from '../../../ui/Table/Table';
import { ShipmentPriorityIcon } from './ShipmentPriorityIcon';

type ShipmentTooltipProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export const ShipmentTooltip = memo(function ShipmentTooltip({ label, size }: ShipmentTooltipProps) {
  const [draft, setDraft] = useState('');
  const [page, setPage] = useState(0);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  return (
    <span className="shipment-tooltip">
      <ShipmentPriorityIcon label="Shipment priority icon" />
      <Icon variant="ghost" />
      <Table variant="ghost" />
      <button type="submit" onClick={handleSubmit}>Save</button>
      <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
    </span>
  );
});
