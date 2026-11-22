import React from 'react';
import { CopyableId } from '../../../shared/components/CopyableId';
import { EmptySearch } from '../../../shared/components/EmptySearch';
import { Button } from '../../../ui/Button/Button';
import ReportStatusBadge from '../components/ReportStatusBadge';

class DeleteReportDialog extends React.Component {
  render() {
    const { item, onClose, onConfirm } = this.props;

    return (
      <div role="dialog" className="delete-report-dialog">
        <ReportStatusBadge label="Report status badge" />
        <Button>Archive</Button>
        <CopyableId title="Copyable id" />
        <EmptySearch />
      </div>
    );
  }
}

export default DeleteReportDialog;
