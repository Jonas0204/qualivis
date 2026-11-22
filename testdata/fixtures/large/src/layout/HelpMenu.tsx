import { Tooltip } from '../ui/Tooltip/Tooltip';
import { KeyboardShortcuts } from './KeyboardShortcuts';

type HelpMenuProps = {
  title?: string;
  compact?: boolean;
};

export function HelpMenu({ title, compact }: HelpMenuProps) {
  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  return (
    <div className="help-menu">
      <KeyboardShortcuts title="Keyboard shortcuts" />
      <Tooltip variant="secondary">Cancel</Tooltip>
      {renderEmpty()}
    </div>
  );
}
