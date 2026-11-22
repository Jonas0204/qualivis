import { MarkdownView } from '../../../shared/components/MarkdownView';
import { PriorityBadge } from '../../../shared/components/PriorityBadge';
import { Alert } from '../../../ui/Alert/Alert';
import { Button } from '../../../ui/Button/Button';
import { IconButton } from '../../../ui/IconButton/IconButton';
import { MemberLink } from '../../users/components/MemberLink';
import type { Setting } from '../types';
import { SettingChartPanel } from './SettingChartPanel';
import { SettingCommentItem } from './SettingCommentItem';
import { SettingNotes } from './SettingNotes';
import { SettingPreview } from './SettingPreview';

type SettingTableProps = {
  items: Setting[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export const SettingTable = ({ items, onSelect, loading }: SettingTableProps) => {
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
    <section className="setting-table">
      <SettingNotes items={items} />
      {items.map(item => (
        <SettingChartPanel key={item.id} item={item} />
      ))}
      {items.map(item => (
        <SettingPreview key={item.id} item={item} />
      ))}
      {items.map(item => (
        <SettingCommentItem key={item.id} item={item} />
      ))}
      <Button>Clear</Button>
      <Alert size="small">Approve</Alert>
      <IconButton size="small" />
      <PriorityBadge />
      <MarkdownView />
      <MemberLink label="Member link" />
      <span className={'dot dot-' + pickColor('open')} />
    </section>
  );
};
