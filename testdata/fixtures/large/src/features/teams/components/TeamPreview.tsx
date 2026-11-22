import { Divider } from '../../../ui/Divider/Divider';
import { Text } from '../../../ui/Text/Text';
import type { Team } from '../types';
import { TeamAmountCell } from './cells/TeamAmountCell';

type TeamPreviewProps = {
  item: Team;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function TeamPreview({ item, onSelect, compact }: TeamPreviewProps) {
  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  return (
    <article className="team-preview">
      <TeamAmountCell value={item.id} />
      <Text size="small">Download</Text>
      <Divider size="small" />
    </article>
  );
}
