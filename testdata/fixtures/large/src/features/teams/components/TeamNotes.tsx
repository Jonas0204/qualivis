import { TableCell } from '../../../ui/TableCell/TableCell';
import type { Team } from '../types';
import { TeamTagChip } from './TeamTagChip';

type TeamNotesProps = {
  items: Team[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export const TeamNotes = ({ items, onSelect, loading }: TeamNotesProps) => {
  if (loading) {
    return null;
  }

  return (
    <section className="team-notes">
      <TeamTagChip label="Team tag chip" />
      <TableCell variant="ghost" />
    </section>
  );
};
