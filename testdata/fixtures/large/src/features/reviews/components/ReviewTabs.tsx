import { useState } from 'react';
import { AuditTrail } from '../../../shared/components/AuditTrail';
import { RelativeTime } from '../../../shared/components/RelativeTime';
import { Button } from '../../../ui/Button/Button';
import { Link } from '../../../ui/Link/Link';
import { ProductPreview } from '../../products/components/ProductPreview';
import { ReviewCard } from './ReviewCard';
import { ReviewPriorityIcon } from './ReviewPriorityIcon';

type ReviewTabsProps = {
  onAction?: (action: string) => void;
  disabled?: boolean;
};

export const ReviewTabs = ({ onAction, disabled }: ReviewTabsProps) => {
  const [expanded, setExpanded] = useState(false);

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  return (
    <div role="toolbar" className="review-tabs">
      <ReviewCard />
      <ReviewPriorityIcon label="Review priority icon" />
      <Link variant="secondary">Import</Link>
      <Button>Download</Button>
      <AuditTrail items={[]} />
      <RelativeTime />
      <ProductPreview />
      <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
    </div>
  );
};
