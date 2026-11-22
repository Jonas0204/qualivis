import React from 'react';
import { Button } from '../../../ui/Button/Button';
import DeleteAuditEntryDialog from '../dialogs/DeleteAuditEntryDialog';
import AuditEntryAdvancedFields from '../forms/AuditEntryAdvancedFields';
import AuditEntryMetaList from './AuditEntryMetaList';
import AuditEntryNotes from './AuditEntryNotes';

class AuditEntryOverview extends React.Component {
  constructor(props) {
    super(props);
    this.state = { open: false };
    this.handleOpen = this.handleOpen.bind(this);
  }

  renderEmpty() {
    return <p className="empty">Nothing here yet.</p>;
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

    if (!item) {
      return null;
    }

    return (
      <article className="audit-entry-overview">
        <AuditEntryNotes items={[item]} />
        {open && <DeleteAuditEntryDialog item={item} onClose={this.handleClose} />}
        <AuditEntryMetaList item={item} />
        <AuditEntryAdvancedFields />
        <Button variant="secondary">Export</Button>
        {this.renderEmpty()}
        <button type="button" onClick={this.handleOpen}>Open</button>
      </article>
    );
  }
}

export default AuditEntryOverview;
