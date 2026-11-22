import React from 'react';
import { Button } from '../../../ui/Button/Button';
import DeleteAuditEntryDialog from '../dialogs/DeleteAuditEntryDialog';
import AuditEntryPriorityIcon from './AuditEntryPriorityIcon';
import AuditEntryAmountCell from './cells/AuditEntryAmountCell';

class AuditEntryDetailHeader extends React.Component {
  constructor(props) {
    super(props);
    this.state = { open: false };
    this.handleOpen = this.handleOpen.bind(this);
  }

  handleOpen() {
    this.setState({ open: true });
  }

  handleClose = () => {
    this.setState({ open: false });
  };

  render() {
    const { item, onSelect, compact } = this.props;
    const { open } = this.state;

    return (
      <article className="audit-entry-detail-header">
        {open && <DeleteAuditEntryDialog item={item} onClose={this.handleClose} />}
        <AuditEntryAmountCell value={item.id} />
        <AuditEntryPriorityIcon label="Audit entry priority icon" />
        <Button size="small">Cancel</Button>
        <button type="button" onClick={this.handleOpen}>Open</button>
      </article>
    );
  }
}

export default AuditEntryDetailHeader;
