import { useState } from 'react';
import { FeatureFlag } from '../../../shared/components/FeatureFlag';
import { Checkbox } from '../../../ui/Checkbox/Checkbox';
import { MemberAdvancedFields } from '../forms/MemberAdvancedFields';
import { MemberAssignee } from './MemberAssignee';
import { MemberNotes } from './MemberNotes';
import { MemberSummary } from './MemberSummary';

type MemberBulkActionsProps = {
  onAction?: (action: string) => void;
  disabled?: boolean;
};

export function MemberBulkActions({ onAction, disabled }: MemberBulkActionsProps) {
  const [page, setPage] = useState(0);

  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
  };

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  return (
    <div role="toolbar" className="member-bulk-actions">
      <MemberNotes items={[]} />
      <MemberSummary />
      <MemberAdvancedFields />
      <MemberAssignee />
      <Checkbox variant="ghost" />
      <FeatureFlag />
      <button type="button" onClick={handleNextPage}>Next</button>
    </div>
  );
}
