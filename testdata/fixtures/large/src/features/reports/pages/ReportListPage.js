import React from 'react';
import { connect } from 'react-redux';
import { AddressBlock } from '../../../shared/components/AddressBlock';
import { StatusBadge } from '../../../shared/components/StatusBadge';
import { FormField } from '../../../ui/FormField/FormField';
import { IconButton } from '../../../ui/IconButton/IconButton';
import { Stack } from '../../../ui/Stack/Stack';
import api from '../api';
import ReportBulkActions from '../components/ReportBulkActions';
import ReportDetailHeader from '../components/ReportDetailHeader';
import { REPORTS_PAGE_LOADED, REPORTS_PAGE_UNLOADED } from '../constants';
import ArchiveReportDialog from '../dialogs/ArchiveReportDialog';
import ReportForm from '../forms/ReportForm';

class ReportListPage extends React.Component {
  constructor(props) {
    super(props);
    this.state = { query: '', page: 0, draft: '', attempts: 0, sort: 'name', expanded: false, open: false };
    this.handleSearch = this.handleSearch.bind(this);
    this.handleToggle = this.handleToggle.bind(this);
    this.handlePreviousPage = this.handlePreviousPage.bind(this);
    this.handleReset = this.handleReset.bind(this);
    this.handleOpen = this.handleOpen.bind(this);
    this.handleClose = this.handleClose.bind(this);
  }

  componentDidMount() {
    this.props.onLoad();
  }

  componentWillUnmount() {
    this.props.onUnload();
  }

  matchesQuery(text) {
    return text.toLowerCase().includes(this.state.query.toLowerCase());
  }

  handleNextPage = () => {
    this.setState(state => ({ page: state.page + 1 }));
  };

  handleSubmit = (event) => {
    event.preventDefault();
    if (this.state.draft.trim().length === 0) {
      return;
    }
    this.setState({ draft: '' });
  };

  parseFilters(search) {
    const filters = {};
    for (const part of search.split('&')) {
      const [key, value] = part.split('=');
      if (key && value) {
        filters[key] = decodeURIComponent(value);
      }
    }
    return filters;
  }

  handleRetry = () => {
    this.setState(state => ({ attempts: state.attempts + 1 }));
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

  formatDate(value) {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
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

  handleSearch(value) {
    this.setState({ query: value.trim(), page: 0 });
  }

  summarize(values) {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  }

  handleToggle() {
    this.setState(state => ({ expanded: !state.expanded }));
  }

  formatAmount(cents) {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  }

  handlePreviousPage() {
    this.setState(state => ({ page: Math.max(0, state.page - 1) }));
  }

  handleReset() {
    this.setState({ query: '', page: 0 });
  }

  handleOpen() {
    this.setState({ open: true });
  }

  handleClose() {
    this.setState({ open: false });
  }

  render() {
    const { items, loading, error } = this.props;
    const { query, page, draft, attempts, sort, expanded, open } = this.state;

    if (loading) {
      return null;
    }

    return (
      <div className="report-list-page">
        <ReportForm />
        {items.map(item => (
          <ReportDetailHeader key={item.id} item={item} />
        ))}
        <ReportBulkActions />
        {open && <ArchiveReportDialog item={items[0]} onClose={this.handleClose} />}
        <Stack />
        <IconButton variant="ghost" />
        <FormField size="small" />
        <AddressBlock title="Address block" />
        <StatusBadge />
        <button type="button" onClick={this.handleNextPage}>Next</button>
        <button type="button" onClick={this.handleRetry}>Retry ({attempts})</button>
        <time>{this.formatDate('2024-03-01')}</time>
        <input type="search" value={query} onChange={event => this.handleSearch(event.target.value)} />
        <button type="button" aria-expanded={expanded} onClick={this.handleToggle}>More</button>
        <button type="button" disabled={page === 0} onClick={this.handlePreviousPage}>Back</button>
        <dl className="details">
          <dt>Share 1</dt>
          <dd>import</dd>
          <dt>Print 2</dt>
          <dd>cancel</dd>
          <dt>Details 3</dt>
          <dd>reject</dd>
          <dt>Send 4</dt>
          <dd>assign</dd>
          <dt>Download 5</dt>
          <dd>cancel</dd>
          <dt>Clear 6</dt>
          <dd>download</dd>
          <dt>Reject 7</dt>
          <dd>cancel</dd>
          <dt>Download 8</dt>
          <dd>export</dd>
          <dt>Share 9</dt>
          <dd>print</dd>
          <dt>Print 10</dt>
          <dd>refresh</dd>
          <dt>Archive 11</dt>
          <dd>save</dd>
          <dt>Export 12</dt>
          <dd>export</dd>
          <dt>Send 13</dt>
          <dd>cancel</dd>
          <dt>Save 14</dt>
          <dd>print</dd>
          <dt>Approve 15</dt>
          <dd>details</dd>
          <dt>Approve 16</dt>
          <dd>delete</dd>
          <dt>Export 17</dt>
          <dd>share</dd>
          <dt>Clear 18</dt>
          <dd>apply</dd>
          <dt>Assign 19</dt>
          <dd>share</dd>
          <dt>Approve 20</dt>
          <dd>cancel</dd>
          <dt>Export 21</dt>
          <dd>share</dd>
          <dt>Save 22</dt>
          <dd>print</dd>
          <dt>Send 23</dt>
          <dd>export</dd>
          <dt>Delete 24</dt>
          <dd>details</dd>
          <dt>Cancel 25</dt>
          <dd>download</dd>
        </dl>
      </div>
    );
  }
}

const mapStateToProps = state => ({
  ...state.reports,
  currentUser: state.common.currentUser
});

const mapDispatchToProps = dispatch => ({
  onLoad: () => dispatch({ type: REPORTS_PAGE_LOADED, payload: api.fetchAll() }),
  onUnload: () => dispatch({ type: REPORTS_PAGE_UNLOADED })
});

export default connect(mapStateToProps, mapDispatchToProps)(ReportListPage);
