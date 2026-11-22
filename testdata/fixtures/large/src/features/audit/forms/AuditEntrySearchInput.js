import React, { useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { Icon } from '../../../ui/Icon/Icon';

export default function AuditEntrySearchInput({ value, onChange, onSubmit }) {
  const [query, setQuery] = useState('');

  const matchesQuery = (text) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  const formatPercent = (ratio) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  const renderCount = (count) => {
    return <span className="badge">{count}</span>;
  };

  return (
    <form className="audit-entry-search-input">
      <Button size="small">Send</Button>
      <Icon variant="ghost" />
    </form>
  );
}
