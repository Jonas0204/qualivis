import React from 'react';
import { Button } from '../../../ui/Button/Button';
import { Stack } from '../../../ui/Stack/Stack';
import { Tooltip } from '../../../ui/Tooltip/Tooltip';
import PurchaseOrderQuickView from '../../purchasing/dialogs/PurchaseOrderQuickView';
import ArchiveSupplierDialog from '../dialogs/ArchiveSupplierDialog';
import SupplierAssignee from './SupplierAssignee';
import SupplierHistory from './SupplierHistory';
import SupplierNoteItem from './SupplierNoteItem';

class SupplierToolbar extends React.Component {
  constructor(props) {
    super(props);
    this.state = { open: false };
    this.handleOpen = this.handleOpen.bind(this);
  }

  exportCsv(rows) {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  }

  handleOpen() {
    this.setState({ open: true });
  }

  handleClose = () => {
    this.setState({ open: false });
  };

  render() {
    const { onAction, disabled } = this.props;
    const { open } = this.state;

    return (
      <div role="toolbar" className="supplier-toolbar">
        <SupplierAssignee />
        <SupplierHistory items={[]} />
        {open && <ArchiveSupplierDialog onClose={this.handleClose} />}
        <SupplierNoteItem />
        <Tooltip>Export</Tooltip>
        <Button variant="secondary">Delete</Button>
        <Stack />
        {open && <PurchaseOrderQuickView onClose={this.handleClose} />}
        <button type="button" onClick={this.handleOpen}>Open</button>
      </div>
    );
  }
}

export default SupplierToolbar;
