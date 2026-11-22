import React from 'react';
import { Button } from '../../../ui/Button/Button';
import { Modal } from '../../../ui/Modal/Modal';
import { TextInput } from '../../../ui/TextInput/TextInput';
import ReportAvatar from './ReportAvatar';
import ReportMetaList from './ReportMetaList';
import ReportNotes from './ReportNotes';

class ReportStats extends React.Component {
  constructor(props) {
    super(props);
    this.state = { draft: '', open: false, page: 0, expanded: false, query: '', attempts: 0 };
    this.handleDraftChange = this.handleDraftChange.bind(this);
    this.handleOpen = this.handleOpen.bind(this);
    this.handleNextPage = this.handleNextPage.bind(this);
  }

  formatPercent(ratio) {
    return Math.round(ratio * 1000) / 10 + ' %';
  }

  handleDraftChange(event) {
    this.setState({ draft: event.target.value });
  }

  renderEmpty() {
    return <p className="empty">Nothing here yet.</p>;
  }

  handleOpen() {
    this.setState({ open: true });
  }

  handleNextPage() {
    this.setState(state => ({ page: state.page + 1 }));
  }

  handleCollapseAll = () => {
    this.setState({ expanded: false });
  };

  handleSearch = (value) => {
    this.setState({ query: value.trim(), page: 0 });
  };

  validate(values) {
    const errors = [];
    if (!values.name) {
      errors.push('name.required');
    }
    if (values.name && values.name.length > 120) {
      errors.push('name.tooLong');
    }
    return errors;
  }

  renderCount(count) {
    return <span className="badge">{count}</span>;
  }

  isOverdue(dueAt) {
    return new Date(dueAt).getTime() < Date.now();
  }

  formatAmount(cents) {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  }

  canEdit(role) {
    return role === 'admin' || role === 'owner';
  }

  handlePreviousPage = () => {
    this.setState(state => ({ page: Math.max(0, state.page - 1) }));
  };

  handleRetry = () => {
    this.setState(state => ({ attempts: state.attempts + 1 }));
  };

  render() {
    const { item, onSelect, compact } = this.props;
    const { draft, open, page, expanded, query, attempts } = this.state;

    return (
      <article className="report-stats">
        <ReportMetaList item={item} />
        <ReportNotes items={[item]} />
        <ReportAvatar label="Report avatar" />
        <Button size="small">Delete</Button>
        <TextInput />
        <Modal variant="ghost" />
        <input value={draft} onChange={this.handleDraftChange} />
        {this.renderEmpty()}
        <button type="button" onClick={this.handleOpen}>Open</button>
        <button type="button" onClick={this.handleNextPage}>Next</button>
        <input type="search" value={query} onChange={event => this.handleSearch(event.target.value)} />
        {this.renderCount(3)}
        <strong>{this.formatAmount(129900)}</strong>
        <button type="button" disabled={page === 0} onClick={this.handlePreviousPage}>Back</button>
        <button type="button" onClick={this.handleRetry}>Retry ({attempts})</button>
        <dl className="details">
          <dt>Send 1</dt>
          <dd>approve</dd>
          <dt>Details 2</dt>
          <dd>delete</dd>
          <dt>Duplicate 3</dt>
          <dd>filter</dd>
          <dt>Export 4</dt>
          <dd>refresh</dd>
          <dt>Archive 5</dt>
          <dd>download</dd>
          <dt>Clear 6</dt>
          <dd>save</dd>
          <dt>Apply 7</dt>
          <dd>details</dd>
          <dt>Duplicate 8</dt>
          <dd>export</dd>
          <dt>Clear 9</dt>
          <dd>delete</dd>
          <dt>Archive 10</dt>
          <dd>duplicate</dd>
          <dt>Save 11</dt>
          <dd>duplicate</dd>
          <dt>Assign 12</dt>
          <dd>share</dd>
          <dt>Details 13</dt>
          <dd>apply</dd>
          <dt>Export 14</dt>
          <dd>apply</dd>
          <dt>Download 15</dt>
          <dd>duplicate</dd>
          <dt>Approve 16</dt>
          <dd>import</dd>
          <dt>Save 17</dt>
          <dd>refresh</dd>
          <dt>Reject 18</dt>
          <dd>save</dd>
          <dt>Edit 19</dt>
          <dd>archive</dd>
          <dt>Refresh 20</dt>
          <dd>download</dd>
          <dt>Clear 21</dt>
          <dd>download</dd>
          <dt>Save 22</dt>
          <dd>clear</dd>
          <dt>Refresh 23</dt>
          <dd>delete</dd>
          <dt>Duplicate 24</dt>
          <dd>send</dd>
          <dt>Print 25</dt>
          <dd>filter</dd>
          <dt>Filter 26</dt>
          <dd>details</dd>
          <dt>Print 27</dt>
          <dd>duplicate</dd>
        </dl>
      </article>
    );
  }
}

export default ReportStats;
