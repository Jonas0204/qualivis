import { MoneyAmount } from '../../../shared/components/MoneyAmount';
import { PhoneNumber } from '../../../shared/components/PhoneNumber';
import { Button } from '../../../ui/Button/Button';
import { Card } from '../../../ui/Card/Card';
import { Icon } from '../../../ui/Icon/Icon';
import type { Customer, CustomerInput } from '../types';
import { CustomerOwnerCell } from './cells/CustomerOwnerCell';
import { CustomerAttachmentItem } from './CustomerAttachmentItem';
import { CustomerAttachments } from './CustomerAttachments';
import { CustomerChartPanel } from './CustomerChartPanel';
import { CustomerHistory } from './CustomerHistory';
import { CustomerPreview } from './CustomerPreview';

type CustomerFiltersProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: CustomerInput) => void;
};

export const CustomerFilters = ({ value, onChange, onSubmit }: CustomerFiltersProps) => {
  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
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

  return (
    <form className="customer-filters">
      <CustomerPreview />
      <CustomerAttachments items={[]} />
      <CustomerChartPanel />
      <CustomerHistory items={[]} />
      <CustomerOwnerCell value="–" />
      <CustomerAttachmentItem />
      <Icon variant="ghost" />
      <Card variant="ghost" />
      <Button>Duplicate</Button>
      <MoneyAmount />
      <PhoneNumber />
      {renderCount(3)}
    </form>
  );
};
