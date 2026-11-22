import { Button } from '../../ui/Button/Button';
import { Inline } from '../../ui/Inline/Inline';
import { Modal } from '../../ui/Modal/Modal';

type TrendIndicatorProps = {
  title?: string;
  compact?: boolean;
};

export const TrendIndicator = ({ title, compact }: TrendIndicatorProps) => {
  return (
    <div className="trend-indicator">
      <Button variant="secondary">Duplicate</Button>
      <Modal />
      <Inline size="small" />
    </div>
  );
};
