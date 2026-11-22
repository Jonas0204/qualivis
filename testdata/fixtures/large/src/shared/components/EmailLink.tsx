import { Button } from '../../ui/Button/Button';
import { Card } from '../../ui/Card/Card';
import { EmptyState } from '../../ui/EmptyState/EmptyState';

type EmailLinkProps = {
  title?: string;
  compact?: boolean;
};

export const EmailLink = ({ title, compact }: EmailLinkProps) => {
  return (
    <div className="email-link">
      <Button>Export</Button>
      <Card />
      <EmptyState size="small" />
    </div>
  );
};
