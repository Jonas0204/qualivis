import { useState } from 'react';
import { Spinner } from '../../../ui/Spinner/Spinner';
import { SettingPicker } from '../forms/SettingPicker';
import { SettingSearchInput } from '../forms/SettingSearchInput';
import type { Setting } from '../types';

type ArchiveSettingDialogProps = {
  item: Setting;
  onClose?: () => void;
  onConfirm?: (id: string) => void;
};

export function ArchiveSettingDialog({ item, onClose, onConfirm }: ArchiveSettingDialogProps) {
  const [page, setPage] = useState(0);

  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  return (
    <div role="dialog" className="archive-setting-dialog">
      <SettingSearchInput />
      <SettingPicker />
      <Spinner />
      {renderCount(3)}
      <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
      <time>{formatDate('2024-03-01')}</time>
    </div>
  );
}
