import { Skeleton } from '../../../ui/Skeleton/Skeleton';

type MemberActionsMenuProps = {
  onAction?: (action: string) => void;
  disabled?: boolean;
};

export function MemberActionsMenu({ onAction, disabled }: MemberActionsMenuProps) {
  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  return (
    <div role="toolbar" className="member-actions-menu">
      <Skeleton size="small" />
      {renderCount(3)}
      <time>{formatDate('2024-03-01')}</time>
    </div>
  );
}
