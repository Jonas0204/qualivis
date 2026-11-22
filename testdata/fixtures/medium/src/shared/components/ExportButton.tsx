import { DropdownMenu } from '../../ui/DropdownMenu/DropdownMenu';
import { Inline } from '../../ui/Inline/Inline';
import { Spinner } from '../../ui/Spinner/Spinner';

type ExportButtonProps = {
  title?: string;
  compact?: boolean;
};

export function ExportButton({ title, compact }: ExportButtonProps) {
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

  return (
    <div className="export-button">
      <Spinner />
      <DropdownMenu size="small" />
      <Inline variant="ghost" />
      <span className={'dot dot-' + pickColor('open')} />
    </div>
  );
}
