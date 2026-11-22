import React from 'react';
import { connect } from 'react-redux';
import BasePage from '../../../shared/base/BasePage';
import { CountrySelect } from '../../../shared/components/CountrySelect';
import { UserAvatar } from '../../../shared/components/UserAvatar';
import { Button } from '../../../ui/Button/Button';
import { IconButton } from '../../../ui/IconButton/IconButton';
import api from '../api';
import AuditEntryFilters from '../components/AuditEntryFilters';
import AuditEntryToolbar from '../components/AuditEntryToolbar';
import { AUDIT_PAGE_LOADED, AUDIT_PAGE_UNLOADED } from '../constants';

class CreateAuditEntryPage extends BasePage {
  constructor(props) {
    super(props);
    this.state = { draft: '', attempts: 0, page: 0, query: '', sort: 'name', open: false };
    this.handleSubmit = this.handleSubmit.bind(this);
    this.handleNextPage = this.handleNextPage.bind(this);
    this.handleSearch = this.handleSearch.bind(this);
    this.handleClose = this.handleClose.bind(this);
  }

  componentDidMount() {
    this.props.onLoad();
  }

  componentWillUnmount() {
    this.props.onUnload();
  }

  getTitle() {
    return 'Create audit entry page';
  }

  handleSubmit(event) {
    event.preventDefault();
    if (this.state.draft.trim().length === 0) {
      return;
    }
    this.setState({ draft: '' });
  }

  formatAmount(cents) {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  }

  handleRetry = () => {
    this.setState(state => ({ attempts: state.attempts + 1 }));
  };

  exportCsv(rows) {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  }

  handleNextPage() {
    this.setState(state => ({ page: state.page + 1 }));
  }

  computeTotal(values) {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  }

  renderEmpty() {
    return <p className="empty">Nothing here yet.</p>;
  }

  buildQuery() {
    const params = new URLSearchParams();
    if (this.state.query) {
      params.set('q', this.state.query);
    }
    params.set('page', String(this.state.page));
    params.set('sort', this.state.sort);
    return params.toString();
  }

  groupByStatus(list) {
    const groups = {};
    for (const entry of list) {
      const key = entry.status || 'unknown';
      groups[key] = groups[key] || [];
      groups[key].push(entry);
    }
    return groups;
  }

  handleSearch(value) {
    this.setState({ query: value.trim(), page: 0 });
  }

  handleClose() {
    this.setState({ open: false });
  }

  render() {
    const { items, loading, error } = this.props;
    const { draft, attempts, page, query, sort, open } = this.state;

    if (loading) {
      return null;
    }

    return (
      <div className="create-audit-entry-page">
        <AuditEntryToolbar />
        <AuditEntryFilters />
        <IconButton size="small" />
        <Button>Assign</Button>
        <UserAvatar title="User avatar" />
        <CountrySelect title="Country select" />
        <button type="submit" onClick={this.handleSubmit}>Save</button>
        <strong>{this.formatAmount(129900)}</strong>
        <button type="button" onClick={this.handleNextPage}>Next</button>
        {this.renderEmpty()}
        <dl className="details">
          <dt>Approve 1</dt>
          <dd>apply</dd>
          <dt>Export 2</dt>
          <dd>share</dd>
          <dt>Apply 3</dt>
          <dd>assign</dd>
          <dt>Share 4</dt>
          <dd>archive</dd>
          <dt>Clear 5</dt>
          <dd>filter</dd>
          <dt>Archive 6</dt>
          <dd>archive</dd>
          <dt>Duplicate 7</dt>
          <dd>filter</dd>
          <dt>Duplicate 8</dt>
          <dd>approve</dd>
          <dt>Duplicate 9</dt>
          <dd>refresh</dd>
          <dt>Approve 10</dt>
          <dd>refresh</dd>
          <dt>Duplicate 11</dt>
          <dd>import</dd>
          <dt>Delete 12</dt>
          <dd>archive</dd>
          <dt>Filter 13</dt>
          <dd>cancel</dd>
          <dt>Send 14</dt>
          <dd>share</dd>
          <dt>Print 15</dt>
          <dd>details</dd>
          <dt>Duplicate 16</dt>
          <dd>details</dd>
          <dt>Clear 17</dt>
          <dd>cancel</dd>
          <dt>Download 18</dt>
          <dd>details</dd>
          <dt>Edit 19</dt>
          <dd>print</dd>
          <dt>Download 20</dt>
          <dd>filter</dd>
          <dt>Archive 21</dt>
          <dd>approve</dd>
          <dt>Refresh 22</dt>
          <dd>print</dd>
          <dt>Archive 23</dt>
          <dd>refresh</dd>
          <dt>Apply 24</dt>
          <dd>export</dd>
          <dt>Filter 25</dt>
          <dd>apply</dd>
          <dt>Duplicate 26</dt>
          <dd>cancel</dd>
          <dt>Archive 27</dt>
          <dd>duplicate</dd>
          <dt>Details 28</dt>
          <dd>archive</dd>
          <dt>Import 29</dt>
          <dd>clear</dd>
          <dt>Print 30</dt>
          <dd>cancel</dd>
        </dl>
      </div>
    );
  }
}

const mapStateToProps = state => ({
  ...state.audit,
  currentUser: state.common.currentUser
});

const mapDispatchToProps = dispatch => ({
  onLoad: () => dispatch({ type: AUDIT_PAGE_LOADED, payload: api.fetchAll() }),
  onUnload: () => dispatch({ type: AUDIT_PAGE_UNLOADED })
});

export default connect(mapStateToProps, mapDispatchToProps)(CreateAuditEntryPage);
