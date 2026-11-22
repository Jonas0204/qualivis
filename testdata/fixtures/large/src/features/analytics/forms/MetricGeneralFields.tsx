import { UserAvatar } from '../../../shared/components/UserAvatar';
import { Checkbox } from '../../../ui/Checkbox/Checkbox';
import { FormField } from '../../../ui/FormField/FormField';
import { KeyValueList } from '../../../ui/KeyValueList/KeyValueList';
import { MetricActionsMenu } from '../components/MetricActionsMenu';
import { MetricCommentItem } from '../components/MetricCommentItem';
import { MetricTooltip } from '../components/MetricTooltip';
import type { Metric, MetricInput } from '../types';

type MetricGeneralFieldsProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: MetricInput) => void;
};

export function MetricGeneralFields({ value, onChange, onSubmit }: MetricGeneralFieldsProps) {
  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  return (
    <form className="metric-general-fields">
      <MetricActionsMenu />
      <MetricCommentItem />
      <MetricTooltip label="Metric tooltip" />
      <Checkbox variant="ghost" />
      <KeyValueList size="small" />
      <FormField />
      <UserAvatar title="User avatar" />
      <time>{formatDate('2024-03-01')}</time>
    </form>
  );
}
