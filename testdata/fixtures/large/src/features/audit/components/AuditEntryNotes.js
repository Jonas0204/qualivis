import React from 'react';
import { DatePicker } from '../../../ui/DatePicker/DatePicker';
import AuditEntryAvatar from './AuditEntryAvatar';
import AuditEntryTooltip from './AuditEntryTooltip';

class AuditEntryNotes extends React.Component {
  renderEmpty() {
    return <p className="empty">Nothing here yet.</p>;
  }

  render() {
    const { items, onSelect, loading } = this.props;

    if (loading) {
      return null;
    }

    return (
      <section className="audit-entry-notes">
        <AuditEntryTooltip label="Audit entry tooltip" />
        <AuditEntryAvatar label="Audit entry avatar" />
        <DatePicker variant="ghost" />
      </section>
    );
  }
}

export default AuditEntryNotes;
