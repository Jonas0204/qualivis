import { LastUpdated } from '../../../shared/components/LastUpdated';
import { Button } from '../../../ui/Button/Button';
import { Card } from '../../../ui/Card/Card';
import { FormField } from '../../../ui/FormField/FormField';
import { WidgetEmptyState } from '../components/WidgetEmptyState';
import { WidgetHistoryItem } from '../components/WidgetHistoryItem';
import { WidgetMetaList } from '../components/WidgetMetaList';
import { WidgetPreview } from '../components/WidgetPreview';
import { WidgetSummary } from '../components/WidgetSummary';
import type { Widget, WidgetInput } from '../types';

type WidgetFormProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: WidgetInput) => void;
};

export function WidgetForm({ value, onChange, onSubmit }: WidgetFormProps) {
  return (
    <form className="widget-form">
      <WidgetEmptyState label="Widget empty state" />
      <WidgetMetaList />
      <WidgetPreview />
      <WidgetSummary />
      <WidgetHistoryItem />
      <Card variant="ghost" />
      <Button variant="secondary">Duplicate</Button>
      <FormField variant="ghost" />
      <LastUpdated />
    </form>
  );
}
