import { Button } from '../../ui/Button/Button';
import { Inline } from '../../ui/Inline/Inline';

type CopyableIdProps = {
  title?: string;
  compact?: boolean;
};

export const CopyableId = ({ title, compact }: CopyableIdProps) => {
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

  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  return (
    <div className="copyable-id">
      <Inline size="small" />
      <Button size="small">Assign</Button>
      {renderCount(3)}
    </div>
  );
};
