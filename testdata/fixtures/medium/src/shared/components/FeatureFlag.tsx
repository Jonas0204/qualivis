import { Button } from '../../ui/Button/Button';
import { Text } from '../../ui/Text/Text';
import { TagList } from './TagList';

type FeatureFlagProps = {
  title?: string;
  compact?: boolean;
};

export const FeatureFlag = ({ title, compact }: FeatureFlagProps) => {
  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  return (
    <div className="feature-flag">
      <TagList items={[]} />
      <Text variant="secondary">Assign</Text>
      <Button size="small">Clear</Button>
    </div>
  );
};
