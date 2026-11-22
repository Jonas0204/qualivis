import { useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { Modal } from '../../../ui/Modal/Modal';

type MetricTagChipProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export const MetricTagChip = ({ label, size }: MetricTagChipProps) => {
  const [attempts, setAttempts] = useState(0);

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  return (
    <span className="metric-tag-chip">
      <Modal size="small" />
      <Button>Send</Button>
    </span>
  );
};
