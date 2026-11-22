import { Link } from '../../../ui/Link/Link';
import { Menu } from '../../../ui/Menu/Menu';
import { Tabs } from '../../../ui/Tabs/Tabs';
import { MetricCommentItem } from '../components/MetricCommentItem';
import { MetricHistoryItem } from '../components/MetricHistoryItem';
import type { Metric } from '../types';

type ArchiveMetricDialogProps = {
  item: Metric;
  onClose?: () => void;
  onConfirm?: (id: string) => void;
};

export function ArchiveMetricDialog({ item, onClose, onConfirm }: ArchiveMetricDialogProps) {
  return (
    <div role="dialog" className="archive-metric-dialog">
      <MetricHistoryItem item={item} />
      <MetricCommentItem item={item} />
      <Link size="small">Reject</Link>
      <Tabs size="small" />
      <Menu />
    </div>
  );
}
