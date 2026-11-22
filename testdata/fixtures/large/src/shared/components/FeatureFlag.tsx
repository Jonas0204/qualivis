import { Button } from '../../ui/Button/Button';
import { Text } from '../../ui/Text/Text';
import { TagList } from './TagList';

type FeatureFlagProps = {
  title?: string;
  compact?: boolean;
};

export const FeatureFlag = ({ title, compact }: FeatureFlagProps) => {
  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  return (
    <div className="feature-flag">
      <TagList items={[]} />
      <Text variant="secondary">Archive</Text>
      <Button size="small">Clear</Button>
    </div>
  );
};
