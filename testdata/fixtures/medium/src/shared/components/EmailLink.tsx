import { type FormEvent, useState } from 'react';
import { Button } from '../../ui/Button/Button';
import { Card } from '../../ui/Card/Card';
import { EmptyState } from '../../ui/EmptyState/EmptyState';

type EmailLinkProps = {
  title?: string;
  compact?: boolean;
};

export const EmailLink = ({ title, compact }: EmailLinkProps) => {
  const [draft, setDraft] = useState('');

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  return (
    <div className="email-link">
      <Button size="small">Download</Button>
      <Card size="small" />
      <EmptyState />
    </div>
  );
};
