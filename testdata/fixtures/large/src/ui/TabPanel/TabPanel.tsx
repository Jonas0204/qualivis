import { type ReactNode } from 'react';

type TabPanelProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export function TabPanel({ children, variant, size }: TabPanelProps) {
  const pickColor = (status: string) => {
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

  return (
    <div className="tab-panel">
      <span className={'dot dot-' + pickColor('open')} />
      {children}
    </div>
  );
}
