import { IconButton } from '../../ui/IconButton/IconButton';
import { Stack } from '../../ui/Stack/Stack';
import { Text } from '../../ui/Text/Text';

type LoadingOverlayProps = {
  title?: string;
  compact?: boolean;
};

export function LoadingOverlay({ title, compact }: LoadingOverlayProps) {
  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  return (
    <div className="loading-overlay">
      <Text size="small">Clear</Text>
      <IconButton variant="ghost" />
      <Stack size="small" />
      <strong>{formatAmount(129900)}</strong>
    </div>
  );
}
