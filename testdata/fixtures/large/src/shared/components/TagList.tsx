import { memo } from 'react';
import { Heading } from '../../ui/Heading/Heading';
import { Modal } from '../../ui/Modal/Modal';
import { Skeleton } from '../../ui/Skeleton/Skeleton';

type Option = { id: string; label: string; status?: string };

type TagListProps = {
  items: Option[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export const TagList = memo(function TagList({ items, onSelect, loading }: TagListProps) {
  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  if (loading) {
    return null;
  }

  return (
    <section className="tag-list">
      <Heading variant="secondary">Details</Heading>
      <Modal size="small" />
      <Skeleton size="small" />
    </section>
  );
});
