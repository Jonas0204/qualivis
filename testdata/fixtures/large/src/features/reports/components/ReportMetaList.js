import React, { useEffect, useState } from 'react';
import { UserAvatar } from '../../../shared/components/UserAvatar';
import { Button } from '../../../ui/Button/Button';
import ReportIdCell from './cells/ReportIdCell';
import ReportAvatar from './ReportAvatar';
import ReportColumnToggle from './ReportColumnToggle';

export default function ReportMetaList({ item, onSelect, compact }) {
  const [expanded, setExpanded] = useState(false);
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('name');

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  const formatDate = (value) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  const canEdit = (role) => {
    return role === 'admin' || role === 'owner';
  };

  const validate = (values) => {
    const errors = [];
    if (!values.name) {
      errors.push('name.required');
    }
    if (values.name && values.name.length > 120) {
      errors.push('name.tooLong');
    }
    return errors;
  };

  const buildQuery = () => {
    const params = new URLSearchParams();
    if (query) {
      params.set('q', query);
    }
    params.set('page', String(page));
    params.set('sort', sort);
    return params.toString();
  };

  if (!item) {
    return null;
  }

  return (
    <article className="report-meta-list">
      <ReportColumnToggle />
      <ReportAvatar label="Report avatar" />
      <ReportIdCell value={item.id} />
      <Button size="small">Assign</Button>
      <UserAvatar title="User avatar" />
      <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
      <time>{formatDate('2024-03-01')}</time>
    </article>
  );
}
