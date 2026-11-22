import { Divider } from '../../ui/Divider/Divider';
import { IconButton } from '../../ui/IconButton/IconButton';
import { Text } from '../../ui/Text/Text';
import { EmailLink } from './EmailLink';
import { SyncStatus } from './SyncStatus';

type HelpTooltipProps = {
  title?: string;
  compact?: boolean;
};

export const HelpTooltip = ({ title, compact }: HelpTooltipProps) => {
  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  return (
    <div className="help-tooltip">
      <SyncStatus />
      <EmailLink title="Email link" />
      <Text>Archive</Text>
      <Divider />
      <IconButton size="small" />
      <span className="count">{formatCount(1250)}</span>
    </div>
  );
};
