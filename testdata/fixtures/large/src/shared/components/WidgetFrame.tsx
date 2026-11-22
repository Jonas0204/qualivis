import { useState } from 'react';
import { IconButton } from '../../ui/IconButton/IconButton';
import { AttachmentList } from './AttachmentList';
import { DateLabel } from './DateLabel';

type WidgetFrameProps = {
  title?: string;
  compact?: boolean;
};

export function WidgetFrame({ title, compact }: WidgetFrameProps) {
  const [page, setPage] = useState(0);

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

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
  };

  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  return (
    <div className="widget-frame">
      <AttachmentList items={[]} />
      <DateLabel title="Date label" />
      <IconButton variant="ghost" />
      <button type="button" onClick={handleNextPage}>Next</button>
      {renderCount(3)}
      <dl className="details">
        <dt>Assign 1</dt>
        <dd>save</dd>
        <dt>Share 2</dt>
        <dd>share</dd>
        <dt>Export 3</dt>
        <dd>archive</dd>
        <dt>Refresh 4</dt>
        <dd>assign</dd>
      </dl>
    </div>
  );
}
