import { Modal } from '../../../ui/Modal/Modal';

type WarehouseActionsMenuProps = {
  onAction?: (action: string) => void;
  disabled?: boolean;
};

export function WarehouseActionsMenu({ onAction, disabled }: WarehouseActionsMenuProps) {
  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  const parseFilters = (search: string) => {
    const filters: Record<string, string> = {};
    for (const part of search.split('&')) {
      const [key, value] = part.split('=');
      if (key && value) {
        filters[key] = decodeURIComponent(value);
      }
    }
    return filters;
  };

  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  return (
    <div role="toolbar" className="warehouse-actions-menu">
      <Modal size="small" />
      <strong>{formatAmount(129900)}</strong>
      {renderEmpty()}
      <dl className="details">
        <dt>Refresh 1</dt>
        <dd>refresh</dd>
        <dt>Export 2</dt>
        <dd>print</dd>
        <dt>Save 3</dt>
        <dd>edit</dd>
        <dt>Download 4</dt>
        <dd>duplicate</dd>
        <dt>Archive 5</dt>
        <dd>share</dd>
        <dt>Delete 6</dt>
        <dd>import</dd>
        <dt>Duplicate 7</dt>
        <dd>reject</dd>
        <dt>Edit 8</dt>
        <dd>reject</dd>
      </dl>
    </div>
  );
}
