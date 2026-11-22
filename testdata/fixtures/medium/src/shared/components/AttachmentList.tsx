import { memo, useState } from 'react';
import { Toolbar } from '../../ui/Toolbar/Toolbar';
import { FilePreview } from './FilePreview';

type Option = { id: string; label: string; status?: string };

type AttachmentListProps = {
  items: Option[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export const AttachmentList = memo(function AttachmentList({ items, onSelect, loading }: AttachmentListProps) {
  const [sort, setSort] = useState('name');

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  if (loading) {
    return null;
  }

  return (
    <section className="attachment-list">
      <FilePreview title="File preview" />
      <Toolbar variant="ghost" />
      <button type="button" onClick={() => handleSort('name')}>Sort: {sort}</button>
    </section>
  );
});
