import { Barcode } from '../../../shared/components/Barcode';
import { FileDropzone } from '../../../shared/components/FileDropzone';
import { Alert } from '../../../ui/Alert/Alert';
import type { Widget } from '../types';
import { WidgetAttachments } from './WidgetAttachments';
import { WidgetPreview } from './WidgetPreview';

type WidgetStatsProps = {
  item: Widget;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function WidgetStats({ item, onSelect, compact }: WidgetStatsProps) {
  if (!item) {
    return null;
  }

  return (
    <article className="widget-stats">
      <WidgetPreview item={item} />
      <WidgetAttachments items={[item]} />
      <Alert variant="secondary">Assign</Alert>
      <FileDropzone />
      <Barcode title="Barcode" />
    </article>
  );
}
