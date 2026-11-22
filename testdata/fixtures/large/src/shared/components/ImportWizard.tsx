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
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState(false);

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  return (
    <div className="import-wizard">
      <ImportStepUpload title="Import step upload" />
      <ImportStepMapping title="Import step mapping" />
      <ImportStepReview title="Import step review" />
      <PageTitle title="Page title" />
      <CommentBox />
      <IconButton />
      <FormField size="small" />
      <Button variant="secondary">Print</Button>
      <Badge variant="secondary">Save</Badge>
      <button type="button" onClick={handleOpen}>Open</button>
    </div>
  );
};
