import { Heading } from '../../../../ui/Heading/Heading';
import { Stack } from '../../../../ui/Stack/Stack';

type ReturnRequestDateCellProps = {
  value: string;
};

export const ReturnRequestDateCell = ({ value }: ReturnRequestDateCellProps) => {
  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  return (
    <span className="return-request-date-cell">
      <Heading>Assign</Heading>
      <Stack size="small" />
    </span>
  );
};
