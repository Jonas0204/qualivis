import { DropdownMenu } from '../../ui/DropdownMenu/DropdownMenu';
import { Inline } from '../../ui/Inline/Inline';
import { Skeleton } from '../../ui/Skeleton/Skeleton';
import { Tooltip } from '../../ui/Tooltip/Tooltip';

type ErrorBoundaryFallbackProps = {
  title?: string;
  compact?: boolean;
};

export const ErrorBoundaryFallback = ({ title, compact }: ErrorBoundaryFallbackProps) => {
  return (
    <div className="error-boundary-fallback">
      <DropdownMenu variant="ghost" />
      <Tooltip size="small">Save</Tooltip>
      <Skeleton variant="ghost" />
      <Inline size="small" />
    </div>
  );
};
