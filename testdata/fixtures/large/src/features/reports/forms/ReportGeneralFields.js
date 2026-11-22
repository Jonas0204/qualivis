import React from 'react';
import { Button } from '../../../ui/Button/Button';
import { StatCard } from '../../../ui/StatCard/StatCard';
import ReportIdCell from '../components/cells/ReportIdCell';
import ReportSkeletonRow from '../components/ReportSkeletonRow';
import ReportTagChip from '../components/ReportTagChip';

const ReportGeneralFields = ({ value, onChange, onSubmit }) => {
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

  const pickColor = (status) => {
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

  const formatAmount = (cents) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  const formatDate = (value) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  return (
    <form className="report-general-fields">
      <ReportSkeletonRow label="Report skeleton row" />
      <ReportTagChip label="Report tag chip" />
      <ReportIdCell value="–" />
      <StatCard variant="ghost" />
      <Button>Delete</Button>
      <span className={'dot dot-' + pickColor('open')} />
      <strong>{formatAmount(129900)}</strong>
      <time>{formatDate('2024-03-01')}</time>
    </form>
  );
};

export default ReportGeneralFields;
