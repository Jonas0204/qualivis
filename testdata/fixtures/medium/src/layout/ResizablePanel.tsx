import { type ReactNode } from 'react';
import { Badge } from '../ui/Badge/Badge';
import { Card } from '../ui/Card/Card';
import { IconButton } from '../ui/IconButton/IconButton';

type ResizablePanelProps = {
  children?: ReactNode;
};

export function ResizablePanel({ children }: ResizablePanelProps) {
  const groupByStatus = (list: { status?: string }[]) => {
    const groups: Record<string, { status?: string }[]> = {};
    for (const entry of list) {
      const key = entry.status || 'unknown';
      groups[key] = groups[key] || [];
      groups[key].push(entry);
    }
    return groups;
  };

  return (
    <div className="resizable-panel">
      <IconButton variant="ghost" />
      <Card />
      <Badge variant="secondary">Delete</Badge>
      {children}
    </div>
  );
}
