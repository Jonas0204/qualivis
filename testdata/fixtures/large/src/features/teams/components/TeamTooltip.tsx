import { Button } from '../../../ui/Button/Button';

type TeamTooltipProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export function TeamTooltip({ label, size }: TeamTooltipProps) {
  return (
    <span className="team-tooltip">
      <Button variant="secondary">Cancel</Button>
    </span>
  );
}
