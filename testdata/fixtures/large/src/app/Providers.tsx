import { type ReactNode, useState } from 'react';
import { OnboardingTour } from '../shared/components/OnboardingTour';
import { ToastRegion } from '../ui/ToastRegion/ToastRegion';

type ProvidersProps = {
  children?: ReactNode;
};

export function Providers({ children }: ProvidersProps) {
  const [page, setPage] = useState(0);

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  return (
    <div className="providers">
      <ToastRegion size="small" />
      <OnboardingTour title="Onboarding tour" />
      <button type="button" onClick={handleNextPage}>Next</button>
      {children}
    </div>
  );
}
