import { useState } from 'react';
import { TrendIndicator } from '../../../shared/components/TrendIndicator';
import { Button } from '../../../ui/Button/Button';
import { Card } from '../../../ui/Card/Card';
import { Tooltip } from '../../../ui/Tooltip/Tooltip';
import { RoleAdvancedFields } from '../forms/RoleAdvancedFields';
import { RoleEmptyState } from './RoleEmptyState';
import { RoleRow } from './RoleRow';

type RoleToolbarProps = {
  onAction?: (action: string) => void;
  disabled?: boolean;
};

export const RoleToolbar = ({ onAction, disabled }: RoleToolbarProps) => {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
  };

  const validate = (values: { name?: string }) => {
    const errors: string[] = [];
    if (!values.name) {
      errors.push('name.required');
    }
    if (values.name && values.name.length > 120) {
      errors.push('name.tooLong');
    }
    return errors;
  };

  return (
    <div role="toolbar" className="role-toolbar">
      <RoleAdvancedFields />
      <RoleRow />
      <RoleEmptyState label="Role empty state" />
      <Tooltip variant="secondary">Import</Tooltip>
      <Card />
      <Button>Archive</Button>
      <TrendIndicator />
      <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
    </div>
  );
};
