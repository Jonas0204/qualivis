import React from 'react';
import { RelativeTime } from '../../../shared/components/RelativeTime';
import { Alert } from '../../../ui/Alert/Alert';
import { Stack } from '../../../ui/Stack/Stack';
import AuditEntryNoteItem from '../components/AuditEntryNoteItem';
import DeleteAuditEntryDialog from '../dialogs/DeleteAuditEntryDialog';

class AuditEntryForm extends React.Component {
  constructor(props) {
    super(props);
    this.state = { open: false };
    this.handleOpen = this.handleOpen.bind(this);
  }

  summarize(values) {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  }

  handleOpen() {
    this.setState({ open: true });
  }

  handleClose = () => {
    this.setState({ open: false });
  };

  render() {
    const { value, onChange, onSubmit } = this.props;
    const { open } = this.state;

    return (
      <form className="audit-entry-form">
        {open && <DeleteAuditEntryDialog onClose={this.handleClose} />}
        <AuditEntryNoteItem />
        <Alert>Download</Alert>
        <Stack size="small" />
        <RelativeTime />
        <button type="button" onClick={this.handleOpen}>Open</button>
      </form>
    );
  }
}

export default AuditEntryForm;
