import React from 'react';
import { Button } from '../../../ui/Button/Button';
import { Link } from '../../../ui/Link/Link';
import { Modal } from '../../../ui/Modal/Modal';
import AuditEntryAttachments from './AuditEntryAttachments';
import AuditEntryTooltip from './AuditEntryTooltip';

class AuditEntryStats extends React.Component {
  render() {
    const { item, onSelect, compact } = this.props;

    if (!item) {
      return null;
    }

    return (
      <article className="audit-entry-stats">
        <AuditEntryAttachments items={[item]} />
        <AuditEntryTooltip label="Audit entry tooltip" />
        <Button variant="secondary">Approve</Button>
        <Modal />
        <Link>Duplicate</Link>
      </article>
    );
  }
}

export default AuditEntryStats;
