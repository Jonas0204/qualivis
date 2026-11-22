import { type ReactNode } from 'react';
import { OnboardingTour } from '../shared/components/OnboardingTour';
import { ToastRegion } from '../ui/ToastRegion/ToastRegion';

type ProvidersProps = {
  children?: ReactNode;
};

export function Providers({ children }: ProvidersProps) {
  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  return (
    <div className="providers">
      <ToastRegion variant="ghost" />
      <OnboardingTour />
      <time>{formatDate('2024-03-01')}</time>
      {children}
    </div>
  );
}
