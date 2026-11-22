import { FormField } from '../../../ui/FormField/FormField';
import { Table } from '../../../ui/Table/Table';
import type { Promotion, PromotionInput } from '../types';

type PromotionSortSelectProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: PromotionInput) => void;
};

export function PromotionSortSelect({ value, onChange, onSubmit }: PromotionSortSelectProps) {
  return (
    <form className="promotion-sort-select">
      <Table size="small" />
      <FormField size="small" />
    </form>
  );
}
