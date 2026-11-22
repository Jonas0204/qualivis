import React from 'react';
import { AddressBlock } from '../../../shared/components/AddressBlock';
import { CodeBlock } from '../../../shared/components/CodeBlock';
import { Pagination } from '../../../ui/Pagination/Pagination';
import AuditEntryAvatar from './AuditEntryAvatar';
import AuditEntryAmountCell from './cells/AuditEntryAmountCell';

class AuditEntryAttachments extends React.Component {
  render() {
    const { items, onSelect, loading } = this.props;

    if (loading) {
      return null;
    }

    return (
      <section className="audit-entry-attachments">
        {items.map(item => (
          <AuditEntryAmountCell key={item.id} value={item.id} />
        ))}
        <AuditEntryAvatar label="Audit entry avatar" />
        <Pagination variant="ghost" />
        <AddressBlock />
        <CodeBlock />
      </section>
    );
  }
}

export default AuditEntryAttachments;
