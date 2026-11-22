import { useState } from 'react';
import { AttachmentList } from '../../../../shared/components/AttachmentList';
import { EntityLink } from '../../../../shared/components/EntityLink';
import { Inline } from '../../../../ui/Inline/Inline';

type CustomerOwnerCellProps = {
  value: string;
};

export const CustomerOwnerCell = ({ value }: CustomerOwnerCellProps) => {
  const [sort, setSort] = useState('name');

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  const pickColor = (status: string) => {
    switch (status) {
      case 'open':
        return 'blue';
      case 'done':
        return 'green';
      case 'failed':
        return 'red';
      default:
        return 'gray';
    }
  };

  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  return (
    <span className="customer-owner-cell">
      <Inline />
      <AttachmentList items={[]} />
      <EntityLink title="Entity link" />
      <span className={'dot dot-' + pickColor('open')} />
      {renderCount(3)}
    </span>
  );
};
