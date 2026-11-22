import { useState } from 'react';
import { Link } from '../../ui/Link/Link';
import { Switch } from '../../ui/Switch/Switch';

type SyncStatusProps = {
  title?: string;
  compact?: boolean;
};

export function SyncStatus({ title, compact }: SyncStatusProps) {
  const [expanded, setExpanded] = useState(false);

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  return (
    <div className="sync-status">
      <Link>Download</Link>
      <Switch />
    </div>
  );
}
