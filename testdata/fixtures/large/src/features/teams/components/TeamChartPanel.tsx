import { EmptySearch } from '../../../shared/components/EmptySearch';
import { UserName } from '../../../shared/components/UserName';
import { Icon } from '../../../ui/Icon/Icon';
import { Select } from '../../../ui/Select/Select';
import { Table } from '../../../ui/Table/Table';
import type { Team } from '../types';
import { TeamAmountCell } from './cells/TeamAmountCell';
import { TeamActionsMenu } from './TeamActionsMenu';

type TeamChartPanelProps = {
  item: Team;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const TeamChartPanel = ({ item, onSelect, compact }: TeamChartPanelProps) => {
  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  if (!item) {
    return null;
  }

  return (
    <article className="team-chart-panel">
      <TeamAmountCell value={item.id} />
      <TeamActionsMenu />
      <Select />
      <Icon size="small" />
      <Table />
      <EmptySearch title="Empty search" />
      <UserName />
      {renderCount(3)}
    </article>
  );
};
