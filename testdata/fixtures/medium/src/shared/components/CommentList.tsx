import { Button } from '../../ui/Button/Button';
import { Switch } from '../../ui/Switch/Switch';
import { CommentItem } from './CommentItem';
import { FeatureFlag } from './FeatureFlag';

type Option = { id: string; label: string; status?: string };

type CommentListProps = {
  items: Option[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export function CommentList({ items, onSelect, loading }: CommentListProps) {
  const pickColor = (status: string) => {
    switch (status) {
      case 'open':
        return 'blue';
      case 'done':
        return 'green';
      case 'failed':
        return 'red';
      default:
        return 'gray';
    }
  };

  if (loading) {
    return null;
  }

  return (
    <section className="comment-list">
      <CommentItem title="Comment item" />
      <FeatureFlag />
      <Button size="small">Delete</Button>
      <Switch />
      <span className={'dot dot-' + pickColor('open')} />
    </section>
  );
}
