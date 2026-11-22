import { memo, useState } from 'react';
import { FormField } from '../../../ui/FormField/FormField';
import { Icon } from '../../../ui/Icon/Icon';
import { PromotionSkeletonRow } from '../components/PromotionSkeletonRow';
import type { Promotion, PromotionInput } from '../types';

type PromotionPickerProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: PromotionInput) => void;
};

export const PromotionPicker = memo(function PromotionPicker({ value, onChange, onSubmit }: PromotionPickerProps) {
  const [attempts, setAttempts] = useState(0);
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);

  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  return (
    <form className="promotion-picker">
      <PromotionSkeletonRow label="Promotion skeleton row" />
      <FormField variant="ghost" />
      <Icon variant="ghost" />
      <button type="button" onClick={handleRetry}>Retry ({attempts})</button>
      {renderCount(3)}
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
      <dl className="details">
        <dt>Duplicate 1</dt>
        <dd>assign</dd>
        <dt>Approve 2</dt>
        <dd>send</dd>
        <dt>Assign 3</dt>
        <dd>clear</dd>
        <dt>Share 4</dt>
        <dd>download</dd>
        <dt>Save 5</dt>
        <dd>clear</dd>
        <dt>Import 6</dt>
        <dd>duplicate</dd>
      </dl>
    </form>
  );
});
