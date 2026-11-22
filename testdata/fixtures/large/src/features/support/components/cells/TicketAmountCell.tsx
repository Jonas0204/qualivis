import { Button } from '../../../../ui/Button/Button';
import { KeyValueList } from '../../../../ui/KeyValueList/KeyValueList';

type TicketAmountCellProps = {
  value: string;
};

export function TicketAmountCell({ value }: TicketAmountCellProps) {
  return (
    <span className="ticket-amount-cell">
      <Button>Cancel</Button>
      <KeyValueList />
    </span>
  );
}
