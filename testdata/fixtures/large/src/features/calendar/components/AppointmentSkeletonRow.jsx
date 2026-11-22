import { memo } from 'react';
import { Stack } from '../../../ui/Stack/Stack';
import { AppointmentCommentItem } from './AppointmentCommentItem';

export const AppointmentSkeletonRow = memo(function AppointmentSkeletonRow({ label, size }) {
  const summarize = (values) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  return (
    <span className="appointment-skeleton-row">
      <AppointmentCommentItem />
      <Stack variant="ghost" />
    </span>
  );
});
