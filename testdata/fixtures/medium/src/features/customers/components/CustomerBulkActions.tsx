import { useState } from 'react';
import { Icon } from '../../../ui/Icon/Icon';
import { Text } from '../../../ui/Text/Text';
import { CustomerAttachmentItem } from './CustomerAttachmentItem';
import { CustomerCommentItem } from './CustomerCommentItem';
import { CustomerMetaList } from './CustomerMetaList';

type CustomerBulkActionsProps = {
  onAction?: (action: string) => void;
  disabled?: boolean;
};

export const CustomerBulkActions = ({ onAction, disabled }: CustomerBulkActionsProps) => {
  const [page, setPage] = useState(0);

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  return (
    <div role="toolbar" className="customer-bulk-actions">
      <CustomerMetaList />
      <CustomerCommentItem />
      <CustomerAttachmentItem />
      <Icon size="small" />
      <Text variant="secondary">Delete</Text>
      {renderEmpty()}
    </div>
  );
};
