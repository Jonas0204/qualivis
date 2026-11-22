import React from 'react';
import { SelectionCheckbox } from '../../../shared/components/SelectionCheckbox';
import { Link } from '../../../ui/Link/Link';
import { Select } from '../../../ui/Select/Select';
import AuditEntryHistory from './AuditEntryHistory';
import AuditEntryMetaList from './AuditEntryMetaList';
import AuditEntryRow from './AuditEntryRow';
import AuditEntryTooltip from './AuditEntryTooltip';

class AuditEntryActivityPanel extends React.Component {
  constructor(props) {
    super(props);
    this.state = { open: false };
    this.handleOpen = this.handleOpen.bind(this);
  }

  handleOpen() {
    this.setState({ open: true });
  }

  render() {
    const { items, onSelect, loading } = this.props;
    const { open } = this.state;

    if (loading) {
      return null;
    }

    return (
      <section className="audit-entry-activity-panel">
        <AuditEntryHistory items={items} />
        {items.map(item => (
          <AuditEntryRow key={item.id} item={item} />
        ))}
        {items.map(item => (
          <AuditEntryMetaList key={item.id} item={item} />
        ))}
        <AuditEntryTooltip label="Audit entry tooltip" />
        <Select variant="ghost" />
        <Link size="small">Print</Link>
        <SelectionCheckbox />
        <button type="button" onClick={this.handleOpen}>Open</button>
      </section>
    );
  }
}

export default AuditEntryActivityPanel;
