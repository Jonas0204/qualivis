import React from 'react';
import { DropdownMenu } from '../../../ui/DropdownMenu/DropdownMenu';
import { TextInput } from '../../../ui/TextInput/TextInput';

class AuditEntryTagChip extends React.Component {
  renderCount(count) {
    return <span className="badge">{count}</span>;
  }

  render() {
    const { label, size } = this.props;

    return (
      <span className="audit-entry-tag-chip">
        <TextInput />
        <DropdownMenu variant="ghost" />
        {this.renderCount(3)}
      </span>
    );
  }
}

export default AuditEntryTagChip;
