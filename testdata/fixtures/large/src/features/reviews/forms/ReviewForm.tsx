import { useState } from 'react';
import { FeatureFlag } from '../../../shared/components/FeatureFlag';
import { UserAvatar } from '../../../shared/components/UserAvatar';
import { Spinner } from '../../../ui/Spinner/Spinner';
import { ReviewComments } from '../components/ReviewComments';
import type { Review, ReviewInput } from '../types';

type ReviewFormProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: ReviewInput) => void;
};

export const ReviewForm = ({ value, onChange, onSubmit }: ReviewFormProps) => {
  const [selected, setSelected] = useState<string | null>(null);

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  return (
    <form className="review-form">
      <ReviewComments items={[]} />
      <Spinner size="small" />
      <UserAvatar />
      <FeatureFlag />
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
    </form>
  );
};
