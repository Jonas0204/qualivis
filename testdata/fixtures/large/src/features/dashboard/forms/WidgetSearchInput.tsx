import { memo } from 'react';
import { Link } from '../../../ui/Link/Link';
import { WidgetSortSelect } from '../components/WidgetSortSelect';
import type { Widget, WidgetInput } from '../types';

type WidgetSearchInputProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: WidgetInput) => void;
};

export const WidgetSearchInput = memo(function WidgetSearchInput({ value, onChange, onSubmit }: WidgetSearchInputProps) {
  return (
    <form className="widget-search-input">
      <WidgetSortSelect />
      <Link variant="secondary">Apply</Link>
    </form>
  );
});
