import { Button } from '../../ui/Button/Button';
import { Card } from '../../ui/Card/Card';
import { StatCard } from '../../ui/StatCard/StatCard';
import { CountrySelect } from './CountrySelect';

type AddressFormProps = {
  title?: string;
  compact?: boolean;
};

export const AddressForm = ({ title, compact }: AddressFormProps) => {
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
    <div className="address-form">
      <CountrySelect title="Country select" />
      <Card size="small" />
      <StatCard variant="ghost" />
      <Button size="small">Edit</Button>
    </div>
  );
};
