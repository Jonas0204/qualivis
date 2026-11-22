import { useState } from 'react';
import { Stack } from '../../../ui/Stack/Stack';

type MemberColumnToggleProps = {
  onAction?: (action: string) => void;
  disabled?: boolean;
};

export function MemberColumnToggle({ onAction, disabled }: MemberColumnToggleProps) {
  const [expanded, setExpanded] = useState(false);

  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  return (
    <div role="toolbar" className="member-column-toggle">
      <Stack variant="ghost" />
      <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
      <dl className="details">
        <dt>Apply 1</dt>
        <dd>send</dd>
        <dt>Import 2</dt>
        <dd>export</dd>
        <dt>Export 3</dt>
        <dd>assign</dd>
        <dt>Import 4</dt>
        <dd>reject</dd>
        <dt>Download 5</dt>
        <dd>export</dd>
      </dl>
    </div>
  );
}
