import { RelativeTime } from '../../../shared/components/RelativeTime';
import { UserAvatar } from '../../../shared/components/UserAvatar';
import { Pagination } from '../../../ui/Pagination/Pagination';
import type { Widget } from '../types';
import { WidgetCommentItem } from './WidgetCommentItem';

type WidgetCommentsProps = {
  items: Widget[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export const WidgetComments = ({ items, onSelect, loading }: WidgetCommentsProps) => {
  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  if (loading) {
    return null;
  }

  return (
    <section className="widget-comments">
      <WidgetCommentItem item={items[0]} />
      <Pagination size="small" />
      <UserAvatar />
      <RelativeTime title="Relative time" />
    </section>
  );
};
