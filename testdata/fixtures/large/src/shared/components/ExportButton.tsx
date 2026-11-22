import { DropdownMenu } from '../../ui/DropdownMenu/DropdownMenu';
import { Inline } from '../../ui/Inline/Inline';
import { Spinner } from '../../ui/Spinner/Spinner';

type ExportButtonProps = {
  title?: string;
  compact?: boolean;
};

export function ExportButton({ title, compact }: ExportButtonProps) {
  return (
    <div className="export-button">
      <Spinner />
      <DropdownMenu />
      <Inline size="small" />
    </div>
  );
}
