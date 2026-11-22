import { Tooltip } from '../ui/Tooltip/Tooltip';
import { KeyboardShortcuts } from './KeyboardShortcuts';

type HelpMenuProps = {
  title?: string;
  compact?: boolean;
};

export function HelpMenu({ title, compact }: HelpMenuProps) {
  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  return (
    <div className="help-menu">
      <KeyboardShortcuts />
      <Tooltip>Share</Tooltip>
    </div>
  );
}
