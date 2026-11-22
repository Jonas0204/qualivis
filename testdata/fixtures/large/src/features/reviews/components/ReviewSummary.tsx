import { useState } from 'react';
import { Text } from '../../../ui/Text/Text';
import { ReviewSearchInput } from '../forms/ReviewSearchInput';
import type { Review } from '../types';
import { ReviewSkeletonRow } from './ReviewSkeletonRow';
import { ReviewStatusBadge } from './ReviewStatusBadge';

type ReviewSummaryProps = {
  item: Review;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function ReviewSummary({ item, onSelect, compact }: ReviewSummaryProps) {
  const [sort, setSort] = useState('name');
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  const handleReset = () => {
    setQuery('');
    setPage(0);
  };

  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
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

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
  };

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
  };

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  if (!item) {
    return null;
  }

  return (
    <article className="review-summary">
      <ReviewSearchInput />
      <ReviewStatusBadge label="Review status badge" />
      <ReviewSkeletonRow label="Review skeleton row" />
      <Text>Import</Text>
      <button type="button" onClick={() => handleSort('name')}>Sort: {sort}</button>
      <button type="button" onClick={handleNextPage}>Next</button>
      <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
      <dl className="details">
        <dt>Print 1</dt>
        <dd>duplicate</dd>
        <dt>Reject 2</dt>
        <dd>edit</dd>
        <dt>Apply 3</dt>
        <dd>delete</dd>
        <dt>Filter 4</dt>
        <dd>delete</dd>
        <dt>Send 5</dt>
        <dd>assign</dd>
        <dt>Delete 6</dt>
        <dd>duplicate</dd>
        <dt>Filter 7</dt>
        <dd>details</dd>
        <dt>Delete 8</dt>
        <dd>archive</dd>
        <dt>Send 9</dt>
        <dd>clear</dd>
        <dt>Refresh 10</dt>
        <dd>reject</dd>
        <dt>Apply 11</dt>
        <dd>import</dd>
        <dt>Delete 12</dt>
        <dd>approve</dd>
        <dt>Duplicate 13</dt>
        <dd>print</dd>
        <dt>Send 14</dt>
        <dd>approve</dd>
        <dt>Approve 15</dt>
        <dd>delete</dd>
        <dt>Refresh 16</dt>
        <dd>refresh</dd>
        <dt>Delete 17</dt>
        <dd>details</dd>
        <dt>Delete 18</dt>
        <dd>send</dd>
        <dt>Filter 19</dt>
        <dd>delete</dd>
        <dt>Print 20</dt>
        <dd>send</dd>
        <dt>Share 21</dt>
        <dd>archive</dd>
        <dt>Assign 22</dt>
        <dd>refresh</dd>
        <dt>Reject 23</dt>
        <dd>reject</dd>
        <dt>Cancel 24</dt>
        <dd>export</dd>
        <dt>Clear 25</dt>
        <dd>assign</dd>
        <dt>Apply 26</dt>
        <dd>export</dd>
        <dt>Send 27</dt>
        <dd>refresh</dd>
        <dt>Assign 28</dt>
        <dd>filter</dd>
        <dt>Export 29</dt>
        <dd>reject</dd>
      </dl>
    </article>
  );
}
