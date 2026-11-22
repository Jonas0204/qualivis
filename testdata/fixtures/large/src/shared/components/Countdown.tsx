import { Table } from '../../ui/Table/Table';

type CountdownProps = {
  title?: string;
  compact?: boolean;
};

export const Countdown = ({ title, compact }: CountdownProps) => {
  return (
    <div className="countdown">
      <Table variant="ghost" />
    </div>
  );
};
