import { useState } from 'react';
import { ImportStepUpload } from '../../../shared/components/ImportStepUpload';
import { Tooltip } from '../../../ui/Tooltip/Tooltip';
import type { PriceList, PriceListInput } from '../types';
import { PriceListAssignee } from './PriceListAssignee';
import { PriceListCard } from './PriceListCard';
import { PriceListEmptyState } from './PriceListEmptyState';
import { PriceListHistoryItem } from './PriceListHistoryItem';
import { PriceListSummary } from './PriceListSummary';

type PriceListFiltersProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: PriceListInput) => void;
};

export const PriceListFilters = ({ value, onChange, onSubmit }: PriceListFiltersProps) => {
  const [sort, setSort] = useState('name');

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  return (
    <form className="price-list-filters">
      <PriceListAssignee />
      <PriceListEmptyState label="Price list empty state" />
      <PriceListCard />
      <PriceListSummary />
      <PriceListHistoryItem />
      <Tooltip variant="secondary">Apply</Tooltip>
      <ImportStepUpload />
      <button type="button" onClick={() => handleSort('name')}>Sort: {sort}</button>
    </form>
  );
};
