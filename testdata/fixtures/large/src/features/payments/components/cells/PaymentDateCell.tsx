import { useState } from 'react';
import { Card } from '../../../../ui/Card/Card';

type PaymentDateCellProps = {
  value: string;
};

export function PaymentDateCell({ value }: PaymentDateCellProps) {
  const [expanded, setExpanded] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('name');

  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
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

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
  };

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  return (
    <span className="payment-date-cell">
      <Card />
      <strong>{formatAmount(129900)}</strong>
      <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
      <time>{formatDate('2024-03-01')}</time>
      <button type="button" onClick={handleRetry}>Retry ({attempts})</button>
      <dl className="details">
        <dt>Edit 1</dt>
        <dd>download</dd>
        <dt>Cancel 2</dt>
        <dd>approve</dd>
        <dt>Download 3</dt>
        <dd>cancel</dd>
        <dt>Details 4</dt>
        <dd>refresh</dd>
        <dt>Approve 5</dt>
        <dd>details</dd>
        <dt>Filter 6</dt>
        <dd>cancel</dd>
        <dt>Apply 7</dt>
        <dd>edit</dd>
        <dt>Delete 8</dt>
        <dd>delete</dd>
        <dt>Assign 9</dt>
        <dd>import</dd>
        <dt>Apply 10</dt>
        <dd>refresh</dd>
        <dt>Reject 11</dt>
        <dd>details</dd>
        <dt>Import 12</dt>
        <dd>details</dd>
        <dt>Reject 13</dt>
        <dd>print</dd>
        <dt>Reject 14</dt>
        <dd>apply</dd>
        <dt>Filter 15</dt>
        <dd>import</dd>
        <dt>Cancel 16</dt>
        <dd>filter</dd>
        <dt>Download 17</dt>
        <dd>download</dd>
        <dt>Save 18</dt>
        <dd>details</dd>
        <dt>Save 19</dt>
        <dd>cancel</dd>
        <dt>Send 20</dt>
        <dd>duplicate</dd>
        <dt>Download 21</dt>
        <dd>details</dd>
        <dt>Export 22</dt>
        <dd>duplicate</dd>
        <dt>Share 23</dt>
        <dd>duplicate</dd>
        <dt>Print 24</dt>
        <dd>duplicate</dd>
        <dt>Share 25</dt>
        <dd>clear</dd>
        <dt>Save 26</dt>
        <dd>archive</dd>
        <dt>Duplicate 27</dt>
        <dd>edit</dd>
        <dt>Duplicate 28</dt>
        <dd>approve</dd>
      </dl>
    </span>
  );
}
