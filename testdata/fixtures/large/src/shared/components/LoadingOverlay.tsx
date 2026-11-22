import { IconButton } from '../../ui/IconButton/IconButton';
import { Stack } from '../../ui/Stack/Stack';
import { Text } from '../../ui/Text/Text';

type LoadingOverlayProps = {
  title?: string;
  compact?: boolean;
};

export function LoadingOverlay({ title, compact }: LoadingOverlayProps) {
  return (
    <div className="loading-overlay">
      <Text size="small">Assign</Text>
      <IconButton variant="ghost" />
      <Stack />
    </div>
  );
}
