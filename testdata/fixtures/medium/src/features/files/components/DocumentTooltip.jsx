import { memo, useState } from 'react';
import { Link } from '../../../ui/Link/Link';

export const DocumentTooltip = memo(function DocumentTooltip({ label, size }) {
  const [attempts, setAttempts] = useState(0);

  const groupByStatus = (list) => {
    const groups = {};
    for (const entry of list) {
      const key = entry.status || 'unknown';
      groups[key] = groups[key] || [];
      groups[key].push(entry);
    }
    return groups;
  };

  const formatPercent = (ratio) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  return (
    <span className="document-tooltip">
      <Link>Share</Link>
      <button type="button" onClick={handleRetry}>Retry ({attempts})</button>
    </span>
  );
});
