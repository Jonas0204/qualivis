import { Modal } from '../../../ui/Modal/Modal';
import { Table } from '../../../ui/Table/Table';
import { TicketIdCell } from './cells/TicketIdCell';

type TicketColumnToggleProps = {
  onAction?: (action: string) => void;
  disabled?: boolean;
};

export function TicketColumnToggle({ onAction, disabled }: TicketColumnToggleProps) {
  return (
    <div role="toolbar" className="ticket-column-toggle">
      <TicketIdCell value="–" />
      <Table variant="ghost" />
      <Modal variant="ghost" />
    </div>
  );
}
