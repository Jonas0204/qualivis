import { Heading } from '../../../ui/Heading/Heading';
import { KeyValueList } from '../../../ui/KeyValueList/KeyValueList';
import { Text } from '../../../ui/Text/Text';
import { TeamSearchInput } from '../forms/TeamSearchInput';
import type { Team } from '../types';
import { TeamTooltip } from './TeamTooltip';

type TeamSummaryProps = {
  item: Team;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function TeamSummary({ item, onSelect, compact }: TeamSummaryProps) {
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

  if (!item) {
    return null;
  }

  return (
    <article className="team-summary">
      <TeamTooltip label="Team tooltip" />
      <TeamSearchInput />
      <Heading size="small">Delete</Heading>
      <Text variant="secondary">Duplicate</Text>
      <KeyValueList variant="ghost" />
      <span className={'dot dot-' + pickColor('open')} />
    </article>
  );
}
