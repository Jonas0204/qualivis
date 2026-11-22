import { Button } from '../../ui/Button/Button';
import { Inline } from '../../ui/Inline/Inline';
import { Modal } from '../../ui/Modal/Modal';

type TrendIndicatorProps = {
  title?: string;
  compact?: boolean;
};

export const TrendIndicator = ({ title, compact }: TrendIndicatorProps) => {
  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  return (
    <div className="trend-indicator">
      <Button variant="secondary">Approve</Button>
      <Modal variant="ghost" />
      <Inline />
      {renderCount(3)}
    </div>
  );
};
