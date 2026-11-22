import { Button } from '../../../ui/Button/Button';
import { WidgetLink } from './WidgetLink';

type WidgetColumnToggleProps = {
  onAction?: (action: string) => void;
  disabled?: boolean;
};

export const WidgetColumnToggle = ({ onAction, disabled }: WidgetColumnToggleProps) => {
  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  return (
    <div role="toolbar" className="widget-column-toggle">
      <WidgetLink label="Widget link" />
      <Button size="small">Archive</Button>
    </div>
  );
};
