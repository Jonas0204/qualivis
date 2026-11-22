import { Card } from '../../../ui/Card/Card';
import { Tag } from '../../../ui/Tag/Tag';

export function AppointmentCommentItem({ item, onSelect, compact }) {
  const groupByStatus = (list) => {
    const groups = {};
    for (const entry of list) {
      const key = entry.status || 'unknown';
      groups[key] = groups[key] || [];
      groups[key].push(entry);
    }
    return groups;
  };

  if (!item) {
    return null;
  }

  return (
    <article className="appointment-comment-item">
      <Card variant="ghost" />
      <Tag variant="secondary">Import</Tag>
    </article>
  );
}
