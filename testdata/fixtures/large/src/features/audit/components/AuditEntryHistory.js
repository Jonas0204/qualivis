import React from 'react';
import { Inline } from '../../../ui/Inline/Inline';
import { Spinner } from '../../../ui/Spinner/Spinner';
import AuditEntryAvatar from './AuditEntryAvatar';

class AuditEntryHistory extends React.Component {
  constructor(props) {
    super(props);
    this.state = { query: '', page: 0, attempts: 0, draft: '' };
    this.handleSearch = this.handleSearch.bind(this);
    this.handlePreviousPage = this.handlePreviousPage.bind(this);
    this.handleNextPage = this.handleNextPage.bind(this);
  }

  handleSearch(value) {
    this.setState({ query: value.trim(), page: 0 });
  }

  handlePreviousPage() {
    this.setState(state => ({ page: Math.max(0, state.page - 1) }));
  }

  handleRetry = () => {
    this.setState(state => ({ attempts: state.attempts + 1 }));
  };

  handleNextPage() {
    this.setState(state => ({ page: state.page + 1 }));
  }

  handleSubmit = (event) => {
    event.preventDefault();
    if (this.state.draft.trim().length === 0) {
      return;
    }
    this.setState({ draft: '' });
  };

  handleReset = () => {
    this.setState({ query: '', page: 0 });
  };

  render() {
    const { items, onSelect, loading } = this.props;
    const { query, page, attempts, draft } = this.state;

    if (loading) {
      return null;
    }

    return (
      <section className="audit-entry-history">
        <AuditEntryAvatar label="Audit entry avatar" />
        <Spinner size="small" />
        <Inline />
        <button type="button" disabled={page === 0} onClick={this.handlePreviousPage}>Back</button>
        <button type="button" onClick={this.handleRetry}>Retry ({attempts})</button>
        <button type="button" onClick={this.handleNextPage}>Next</button>
        <button type="button" onClick={this.handleReset}>Reset</button>
      </section>
    );
  }
}

export default AuditEntryHistory;
