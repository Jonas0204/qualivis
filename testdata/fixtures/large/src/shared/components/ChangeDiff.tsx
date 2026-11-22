import { Card } from '../../ui/Card/Card';
import { Link } from '../../ui/Link/Link';
import { Modal } from '../../ui/Modal/Modal';
import { Tooltip } from '../../ui/Tooltip/Tooltip';

type ChangeDiffProps = {
  title?: string;
  compact?: boolean;
};

export const ChangeDiff = ({ title, compact }: ChangeDiffProps) => {
  const validate = (values: { name?: string }) => {
    const errors: string[] = [];
    if (!values.name) {
      errors.push('name.required');
    }
    if (values.name && values.name.length > 120) {
      errors.push('name.tooLong');
    }
    return errors;
  };

  return (
    <div className="change-diff">
      <Modal variant="ghost" />
      <Tooltip variant="secondary">Edit</Tooltip>
      <Link>Approve</Link>
      <Card variant="ghost" />
    </div>
  );
};
