import React from 'react';
import { NotesPanel } from '../../../shared/components/NotesPanel';
import { TagList } from '../../../shared/components/TagList';
import { Spinner } from '../../../ui/Spinner/Spinner';
import { TableCell } from '../../../ui/TableCell/TableCell';
import AuditEntryAmountCell from '../components/cells/AuditEntryAmountCell';

class AuditEntryGeneralFields extends React.Component {
  constructor(props) {
    super(props);
    this.state = { query: '', page: 0 };
    this.handleSearch = this.handleSearch.bind(this);
  }

  handleSearch(value) {
    this.setState({ query: value.trim(), page: 0 });
  }

  render() {
    const { value, onChange, onSubmit } = this.props;
    const { query, page } = this.state;

    return (
      <form className="audit-entry-general-fields">
        <AuditEntryAmountCell value="–" />
        <TableCell variant="ghost" />
        <Spinner />
        <TagList items={[]} />
        <NotesPanel title="Notes panel" />
        <input type="search" value={query} onChange={event => this.handleSearch(event.target.value)} />
      </form>
    );
  }
}

export default AuditEntryGeneralFields;
