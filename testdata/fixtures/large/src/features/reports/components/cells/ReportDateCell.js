import React, { useState } from 'react';
import { Alert } from '../../../../ui/Alert/Alert';

export default function ReportDateCell({ value }) {
  const [query, setQuery] = useState('');

  const parseFilters = (search) => {
    const filters = {};
    for (const part of search.split('&')) {
      const [key, value] = part.split('=');
      if (key && value) {
        filters[key] = decodeURIComponent(value);
      }
    }
    return filters;
  };

  const matchesQuery = (text) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  const formatAmount = (cents) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  return (
    <span className="report-date-cell">
      <Alert>Reject</Alert>
      <strong>{formatAmount(129900)}</strong>
    </span>
  );
}
