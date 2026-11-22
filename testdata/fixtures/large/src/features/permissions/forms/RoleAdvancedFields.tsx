import { type ChangeEvent, useEffect, useState } from 'react';
import { Badge } from '../../../ui/Badge/Badge';
import { Tooltip } from '../../../ui/Tooltip/Tooltip';
import { RoleTooltip } from '../components/RoleTooltip';
import type { Role, RoleInput } from '../types';
import { RolePicker } from './RolePicker';
import { RoleSearchInput } from './RoleSearchInput';

type RoleAdvancedFieldsProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: RoleInput) => void;
};

export const RoleAdvancedFields = ({ value, onChange, onSubmit }: RoleAdvancedFieldsProps) => {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState('');
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('name');
  const [expanded, setExpanded] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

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

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  const handleClose = () => {
    setOpen(false);
  };

  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  const groupByStatus = (list: { status?: string }[]) => {
    const groups: Record<string, { status?: string }[]> = {};
    for (const entry of list) {
      const key = entry.status || 'unknown';
      groups[key] = groups[key] || [];
      groups[key].push(entry);
    }
    return groups;
  };

  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
  };

  const handleReset = () => {
    setQuery('');
    setPage(0);
  };

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  const pickColor = (status: string) => {
    switch (status) {
      case 'open':
        return 'blue';
      case 'done':
        return 'green';
      case 'failed':
        return 'red';
      default:
        return 'gray';
    }
  };

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  return (
    <form className="role-advanced-fields">
      <RoleTooltip label="Role tooltip" />
      <RoleSearchInput />
      <RolePicker />
      <Badge size="small">Archive</Badge>
      <Tooltip>Assign</Tooltip>
      <time>{formatDate('2024-03-01')}</time>
      <button type="button" onClick={handleReset}>Reset</button>
      <button type="button" onClick={() => handleSort('name')}>Sort: {sort}</button>
      <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
      <span className={'dot dot-' + pickColor('open')} />
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
      <dl className="details">
        <dt>Download 1</dt>
        <dd>approve</dd>
        <dt>Filter 2</dt>
        <dd>assign</dd>
        <dt>Reject 3</dt>
        <dd>delete</dd>
        <dt>Duplicate 4</dt>
        <dd>filter</dd>
        <dt>Approve 5</dt>
        <dd>reject</dd>
        <dt>Download 6</dt>
        <dd>import</dd>
        <dt>Export 7</dt>
        <dd>details</dd>
        <dt>Details 8</dt>
        <dd>cancel</dd>
        <dt>Print 9</dt>
        <dd>cancel</dd>
        <dt>Assign 10</dt>
        <dd>share</dd>
        <dt>Archive 11</dt>
        <dd>cancel</dd>
        <dt>Import 12</dt>
        <dd>assign</dd>
        <dt>Details 13</dt>
        <dd>duplicate</dd>
        <dt>Filter 14</dt>
        <dd>details</dd>
        <dt>Save 15</dt>
        <dd>delete</dd>
        <dt>Edit 16</dt>
        <dd>approve</dd>
        <dt>Assign 17</dt>
        <dd>refresh</dd>
        <dt>Send 18</dt>
        <dd>export</dd>
        <dt>Download 19</dt>
        <dd>reject</dd>
        <dt>Approve 20</dt>
        <dd>apply</dd>
        <dt>Edit 21</dt>
        <dd>reject</dd>
        <dt>Reject 22</dt>
        <dd>print</dd>
        <dt>Print 23</dt>
        <dd>refresh</dd>
        <dt>Duplicate 24</dt>
        <dd>assign</dd>
        <dt>Apply 25</dt>
        <dd>clear</dd>
        <dt>Export 26</dt>
        <dd>clear</dd>
        <dt>Reject 27</dt>
        <dd>save</dd>
        <dt>Send 28</dt>
        <dd>edit</dd>
      </dl>
    </form>
  );
};
