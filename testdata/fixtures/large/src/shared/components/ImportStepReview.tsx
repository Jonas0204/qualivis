import { type FormEvent, useState } from 'react';
import { Card } from '../../ui/Card/Card';
import { Text } from '../../ui/Text/Text';

type ImportStepReviewProps = {
  title?: string;
  compact?: boolean;
};

export const ImportStepReview = ({ title, compact }: ImportStepReviewProps) => {
  const [expanded, setExpanded] = useState(false);
  const [draft, setDraft] = useState('');

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  return (
    <div className="import-step-review">
      <Card variant="ghost" />
      <Text size="small">Archive</Text>
      <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
      <button type="submit" onClick={handleSubmit}>Save</button>
    </div>
  );
};
