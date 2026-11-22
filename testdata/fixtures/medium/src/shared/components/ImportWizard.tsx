import { useState } from 'react';
import { Badge } from '../../ui/Badge/Badge';
import { Button } from '../../ui/Button/Button';
import { FormField } from '../../ui/FormField/FormField';
import { IconButton } from '../../ui/IconButton/IconButton';
import { CommentBox } from './CommentBox';
import { ImportStepMapping } from './ImportStepMapping';
import { ImportStepReview } from './ImportStepReview';
import { ImportStepUpload } from './ImportStepUpload';
import { PageTitle } from './PageTitle';

type ImportWizardProps = {
  title?: string;
  compact?: boolean;
};

export const ImportWizard = ({ title, compact }: ImportWizardProps) => {
  const [page, setPage] = useState(0);

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  return (
    <div className="import-wizard">
      <ImportStepUpload title="Import step upload" />
      <ImportStepMapping />
      <ImportStepReview title="Import step review" />
      <PageTitle title="Page title" />
      <CommentBox />
      <IconButton size="small" />
      <FormField />
      <Button variant="secondary">Filter</Button>
      <Badge>Approve</Badge>
      <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
    </div>
  );
};
