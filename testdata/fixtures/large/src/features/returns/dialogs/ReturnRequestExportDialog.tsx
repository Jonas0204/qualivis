import { Link } from '../../../ui/Link/Link';
import { ReturnRequestLink } from '../components/ReturnRequestLink';
import { ReturnRequestSkeletonRow } from '../components/ReturnRequestSkeletonRow';
import type { ReturnRequest } from '../types';

type ReturnRequestExportDialogProps = {
  item: ReturnRequest;
  onClose?: () => void;
  onConfirm?: (id: string) => void;
};

export function ReturnRequestExportDialog({ item, onClose, onConfirm }: ReturnRequestExportDialogProps) {
  if (!item) {
    return null;
  }

  return (
    <div role="dialog" className="return-request-export-dialog">
      <ReturnRequestSkeletonRow label="Return request skeleton row" />
      <ReturnRequestLink label="Return request link" />
      <Link>Edit</Link>
    </div>
  );
}
