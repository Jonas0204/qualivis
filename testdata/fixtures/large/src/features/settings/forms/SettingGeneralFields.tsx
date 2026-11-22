import { type FormEvent, useState } from 'react';
import { ActivityFeed } from '../../../shared/components/ActivityFeed';
import { TrendIndicator } from '../../../shared/components/TrendIndicator';
import { StatCard } from '../../../ui/StatCard/StatCard';
import { Tooltip } from '../../../ui/Tooltip/Tooltip';
import { MemberLink } from '../../users/components/MemberLink';
import { SettingSortSelect } from '../components/SettingSortSelect';
import type { Setting, SettingInput } from '../types';

type SettingGeneralFieldsProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: SettingInput) => void;
};

export function SettingGeneralFields({ value, onChange, onSubmit }: SettingGeneralFieldsProps) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('name');
  const [draft, setDraft] = useState('');
  const [open, setOpen] = useState(false);

  const buildQuery = () => {
    const params = new URLSearchParams();
    if (query) {
      params.set('q', query);
    }
    params.set('page', String(page));
    params.set('sort', sort);
    return params.toString();
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  const handleClose = () => {
    setOpen(false);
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

  const handleOpen = () => {
    setOpen(true);
  };

  return (
    <form className="setting-general-fields">
      <SettingSortSelect />
      <StatCard size="small" />
      <Tooltip variant="secondary">Approve</Tooltip>
      <ActivityFeed items={[]} />
      <TrendIndicator title="Trend indicator" />
      <MemberLink label="Member link" />
      <button type="submit" onClick={handleSubmit}>Save</button>
      <button type="button" onClick={handleOpen}>Open</button>
    </form>
  );
}
