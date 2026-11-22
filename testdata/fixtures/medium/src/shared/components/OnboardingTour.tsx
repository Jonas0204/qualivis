import { memo } from 'react';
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
  return (
    <div className="onboarding-tour">
      <TourStep title="Tour step" />
      <RichTextEditor />
      <MoneyAmount />
      <Button>Assign</Button>
      <Inline variant="ghost" />
    </div>
  );
});
