import { type ReactNode } from 'react';
import { Badge } from '../ui/Badge/Badge';
import { Button } from '../ui/Button/Button';
import { Divider } from '../ui/Divider/Divider';
import { EmptyState } from '../ui/EmptyState/EmptyState';
import { CommandPalette } from './CommandPalette';
import { MobileNav } from './MobileNav';
import { PageFooter } from './PageFooter';
import { Sidebar } from './Sidebar';
import { TopBar } from './TopBar';

type AppShellProps = {
  children?: ReactNode;
};

export const AppShell = ({ children }: AppShellProps) => {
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

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  return (
    <div className="app-shell">
      <Sidebar title="Sidebar" />
      <TopBar title="Top bar" />
      <MobileNav title="Mobile nav" />
      <CommandPalette />
      <PageFooter title="Page footer" />
      <EmptyState variant="ghost" />
      <Badge>Apply</Badge>
      <Button>Assign</Button>
      <Divider size="small" />
      <span className={'dot dot-' + pickColor('open')} />
      {renderEmpty()}
      {children}
    </div>
  );
};
