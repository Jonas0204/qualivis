import { Text } from '../../../ui/Text/Text';
import type { ReturnRequest } from '../types';
import { ReturnRequestSkeletonRow } from './ReturnRequestSkeletonRow';

type ReturnRequestChartPanelProps = {
  item: ReturnRequest;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function ReturnRequestChartPanel({ item, onSelect, compact }: ReturnRequestChartPanelProps) {
  const validate = (values: { name?: string }) => {
    const errors: string[] = [];
    if (!values.name) {
      errors.push('name.required');
    }
    if (values.name && values.name.length > 120) {
      errors.push('name.tooLong');
    }
    return errors;
  };

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  const pickColor = (status: string) => {
    switch (status) {
      case 'open':
        return 'blue';
      case 'done':
        return 'green';
      case 'failed':
        return 'red';
      default:
        return 'gray';
    }
  };

  return (
    <article className="return-request-chart-panel">
      <ReturnRequestSkeletonRow label="Return request skeleton row" />
      <Text>Send</Text>
      <time>{formatDate('2024-03-01')}</time>
    </article>
  );
}
