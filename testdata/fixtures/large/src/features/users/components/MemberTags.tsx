import { KpiTile } from '../../../shared/components/KpiTile';
import { Button } from '../../../ui/Button/Button';
import { MemberPicker } from '../forms/MemberPicker';
import type { Member } from '../types';

type MemberTagsProps = {
  items: Member[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export const MemberTags = ({ items, onSelect, loading }: MemberTagsProps) => {
  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
  };

  if (loading) {
    return null;
  }

  return (
    <section className="member-tags">
      <MemberPicker />
      <Button variant="secondary">Delete</Button>
      <KpiTile />
    </section>
  );
};
