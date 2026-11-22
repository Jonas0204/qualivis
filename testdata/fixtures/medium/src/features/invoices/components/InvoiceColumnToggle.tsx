import { Switch } from '../../../ui/Switch/Switch';

type InvoiceColumnToggleProps = {
  onAction?: (action: string) => void;
  disabled?: boolean;
};

export function InvoiceColumnToggle({ onAction, disabled }: InvoiceColumnToggleProps) {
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

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  return (
    <div role="toolbar" className="invoice-column-toggle">
      <Switch />
    </div>
  );
}
