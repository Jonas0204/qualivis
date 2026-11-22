import { type FormEvent, useState } from 'react';
import { Spinner } from '../../../ui/Spinner/Spinner';
import { TeamDateCell } from '../components/cells/TeamDateCell';
import { TeamSkeletonRow } from '../components/TeamSkeletonRow';
import { TeamTooltip } from '../components/TeamTooltip';
import type { Team } from '../types';

type TeamImportDialogProps = {
  item: Team;
  onClose?: () => void;
  onConfirm?: (id: string) => void;
};

export const TeamImportDialog = ({ item, onClose, onConfirm }: TeamImportDialogProps) => {
  const [draft, setDraft] = useState('');

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  return (
    <div role="dialog" className="team-import-dialog">
      <TeamDateCell value={item.id} />
      <TeamSkeletonRow label="Team skeleton row" />
      <TeamTooltip label="Team tooltip" />
      <Spinner />
      <button type="submit" onClick={handleSubmit}>Save</button>
      <time>{formatDate('2024-03-01')}</time>
      <span className="count">{formatCount(1250)}</span>
    </div>
  );
};
