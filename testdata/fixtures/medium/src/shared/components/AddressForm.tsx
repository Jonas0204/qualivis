import { useState } from 'react';
import { Button } from '../../ui/Button/Button';
import { Card } from '../../ui/Card/Card';
import { StatCard } from '../../ui/StatCard/StatCard';
import { CountrySelect } from './CountrySelect';

type AddressFormProps = {
  title?: string;
  compact?: boolean;
};

export const AddressForm = ({ title, compact }: AddressFormProps) => {
  const [page, setPage] = useState(0);

  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  return (
    <div className="address-form">
      <CountrySelect title="Country select" />
      <Card size="small" />
      <StatCard variant="ghost" />
      <Button>Filter</Button>
    </div>
  );
};
