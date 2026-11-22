import React from 'react';
import { BulkActionBar } from '../../../shared/components/BulkActionBar';
import { FilePreview } from '../../../shared/components/FilePreview';
import { Button } from '../../../ui/Button/Button';

const SupplierActionsMenu = ({ onAction, disabled }) => {
  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  return (
    <div role="toolbar" className="supplier-actions-menu">
      <Button variant="secondary">Reject</Button>
      <BulkActionBar title="Bulk action bar" />
      <FilePreview title="File preview" />
      {renderEmpty()}
    </div>
  );
};

export default SupplierActionsMenu;
