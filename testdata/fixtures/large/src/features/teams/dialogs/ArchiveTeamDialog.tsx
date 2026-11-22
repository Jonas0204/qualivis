import { ImportStepUpload } from '../../../shared/components/ImportStepUpload';
import { FormField } from '../../../ui/FormField/FormField';
import { Icon } from '../../../ui/Icon/Icon';
import { MemberPicker } from '../../users/forms/MemberPicker';
import { TeamActionsMenu } from '../components/TeamActionsMenu';
import { TeamCommentItem } from '../components/TeamCommentItem';
import type { Team } from '../types';

type ArchiveTeamDialogProps = {
  item: Team;
  onClose?: () => void;
  onConfirm?: (id: string) => void;
};

export function ArchiveTeamDialog({ item, onClose, onConfirm }: ArchiveTeamDialogProps) {
  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  if (!item) {
    return null;
  }

  return (
    <div role="dialog" className="archive-team-dialog">
      <TeamActionsMenu />
      <TeamCommentItem item={item} />
      <FormField variant="ghost" />
      <Icon variant="ghost" />
      <ImportStepUpload title="Import step upload" />
      <MemberPicker />
      {renderEmpty()}
    </div>
  );
}
