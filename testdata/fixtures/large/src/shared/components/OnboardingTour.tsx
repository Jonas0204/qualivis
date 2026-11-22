import { memo, useState } from 'react';
import { Button } from '../../ui/Button/Button';
import { Inline } from '../../ui/Inline/Inline';
import { MoneyAmount } from './MoneyAmount';
import { RichTextEditor } from './RichTextEditor';
import { TourStep } from './TourStep';

type OnboardingTourProps = {
  title?: string;
  compact?: boolean;
};

export const OnboardingTour = memo(function OnboardingTour({ title, compact }: OnboardingTourProps) {
  const [expanded, setExpanded] = useState(false);

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  return (
    <div className="onboarding-tour">
      <TourStep title="Tour step" />
      <RichTextEditor title="Rich text editor" />
      <MoneyAmount />
      <Button variant="secondary">Print</Button>
      <Inline size="small" />
    </div>
  );
});
