import { useState } from 'react';
import { TourStep } from '../../../shared/components/TourStep';
import { UserPicker } from '../../../shared/components/UserPicker';
import { Button } from '../../../ui/Button/Button';
import { Icon } from '../../../ui/Icon/Icon';
import { Tooltip } from '../../../ui/Tooltip/Tooltip';
import { DocumentPicker } from '../forms/DocumentPicker';

export const DocumentEmptyState = ({ label, size }) => {
  const [draft, setDraft] = useState('');
  const [query, setQuery] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  const matchesQuery = (text) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  const renderCount = (count) => {
    return <span className="badge">{count}</span>;
  };

  const computeTotal = (values) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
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

  return (
    <span className="document-empty-state">
      <DocumentPicker />
      <Tooltip variant="secondary">Approve</Tooltip>
      <Button size="small">Approve</Button>
      <Icon size="small" />
      <TourStep />
      <UserPicker title="User picker" />
      {renderEmpty()}
      {renderCount(3)}
    </span>
  );
};
