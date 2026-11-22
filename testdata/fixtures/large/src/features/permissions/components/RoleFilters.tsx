import { CodeBlock } from '../../../shared/components/CodeBlock';
import { Modal } from '../../../ui/Modal/Modal';
import type { Role, RoleInput } from '../types';
import { RoleChartPanel } from './RoleChartPanel';
import { RoleSkeletonRow } from './RoleSkeletonRow';
import { RoleTagChip } from './RoleTagChip';

type RoleFiltersProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: RoleInput) => void;
};

export const RoleFilters = ({ value, onChange, onSubmit }: RoleFiltersProps) => {
  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  return (
    <form className="role-filters">
      <RoleChartPanel />
      <RoleTagChip label="Role tag chip" />
      <RoleSkeletonRow label="Role skeleton row" />
      <Modal />
      <CodeBlock title="Code block" />
      <time>{formatDate('2024-03-01')}</time>
    </form>
  );
};
