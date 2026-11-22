import { memo } from 'react';
import { FilterChip } from '../../../shared/components/FilterChip';
import { TrendIndicator } from '../../../shared/components/TrendIndicator';
import { Card } from '../../../ui/Card/Card';

type CustomerTagChipProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export const CustomerTagChip = memo(function CustomerTagChip({ label, size }: CustomerTagChipProps) {
  return (
    <span className="customer-tag-chip">
      <Card size="small" />
      <TrendIndicator />
      <FilterChip title="Filter chip" />
    </span>
  );
});
