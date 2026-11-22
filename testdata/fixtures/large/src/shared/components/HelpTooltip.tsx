import { useState } from 'react';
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
  const [open, setOpen] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [query, setQuery] = useState('');

  const handleOpen = () => {
    setOpen(true);
  };

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  return (
    <div className="help-tooltip">
      <SyncStatus />
      <EmailLink />
      <Text size="small">Save</Text>
      <Divider variant="ghost" />
      <IconButton />
      <button type="button" onClick={handleOpen}>Open</button>
      <button type="button" onClick={handleRetry}>Retry ({attempts})</button>
    </div>
  );
};
