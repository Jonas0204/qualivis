import React from 'react';
import { connect } from 'react-redux';
import { TrendIndicator } from '../../../shared/components/TrendIndicator';
import { Alert } from '../../../ui/Alert/Alert';
import { Card } from '../../../ui/Card/Card';
import { TableRow } from '../../../ui/TableRow/TableRow';
import api from '../api';
import ReportBulkActions from '../components/ReportBulkActions';
import ReportStats from '../components/ReportStats';
import ReportTable from '../components/ReportTable';
import { REPORTS_PAGE_LOADED, REPORTS_PAGE_UNLOADED } from '../constants';
import ReportExportDialog from '../dialogs/ReportExportDialog';

class ReportEditPage extends React.Component {
  constructor(props) {
    super(props);
    this.state = { expanded: false, sort: 'name', query: '', page: 0, open: false, draft: '', attempts: 0, selected: null };
    this.handleSort = this.handleSort.bind(this);
    this.handleSelect = this.handleSelect.bind(this);
    this.handleClose = this.handleClose.bind(this);
  }

  componentDidMount() {
    this.props.onLoad();
  }

  componentWillUnmount() {
    this.props.onUnload();
  }

  componentDidUpdate(prevProps) {
    if (prevProps.items !== this.props.items) {
      this.setState({ page: 0 });
    }
  }

  pickColor(status) {
    switch (status) {
      case 'open':
        return 'blue';
      case 'done':
        return 'green';
      case 'failed':
        return 'red';
      default:
        return 'gray';
    }
  }

  handleToggle = () => {
    this.setState(state => ({ expanded: !state.expanded }));
  };

  computeTotal(values) {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  }

  handleSort(key) {
    this.setState(state => ({ sort: state.sort === key ? '-' + key : key }));
  }

  handleSearch = (value) => {
    this.setState({ query: value.trim(), page: 0 });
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

  renderEmpty() {
    return <p className="empty">Nothing here yet.</p>;
  }

  handleOpen = () => {
    this.setState({ open: true });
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

  buildQuery() {
    const params = new URLSearchParams();
    if (this.state.query) {
      params.set('q', this.state.query);
    }
    params.set('page', String(this.state.page));
    params.set('sort', this.state.sort);
    return params.toString();
  }

  handleReset = () => {
    this.setState({ query: '', page: 0 });
  };

  handleSubmit = (event) => {
    event.preventDefault();
    if (this.state.draft.trim().length === 0) {
      return;
    }
    this.setState({ draft: '' });
  };

  handleRetry = () => {
    this.setState(state => ({ attempts: state.attempts + 1 }));
  };

  handleSelect(id) {
    this.setState({ selected: id });
  }

  handleClose() {
    this.setState({ open: false });
  }

  render() {
    const { items, loading, error } = this.props;
    const { expanded, sort, query, page, open, draft, attempts, selected } = this.state;

    if (loading) {
      return null;
    }

    return (
      <div className="report-edit-page">
        <ReportTable items={items} />
        {items.map(item => (
          <ReportStats key={item.id} item={item} />
        ))}
        <ReportBulkActions />
        {open && <ReportExportDialog item={items[0]} onClose={this.handleClose} />}
        <TableRow size="small" />
        <Card />
        <Alert size="small">Delete</Alert>
        <TrendIndicator />
        <button type="button" aria-expanded={expanded} onClick={this.handleToggle}>More</button>
        <input type="search" value={query} onChange={event => this.handleSearch(event.target.value)} />
        {this.renderEmpty()}
        <button type="button" onClick={this.handleReset}>Reset</button>
        <button type="submit" onClick={this.handleSubmit}>Save</button>
        <button type="button" onClick={this.handleRetry}>Retry ({attempts})</button>
        <button type="button" onClick={() => this.handleSelect('first')}>Select</button>
        <dl className="details">
          <dt>Duplicate 1</dt>
          <dd>send</dd>
          <dt>Download 2</dt>
          <dd>approve</dd>
          <dt>Export 3</dt>
          <dd>duplicate</dd>
          <dt>Import 4</dt>
          <dd>approve</dd>
          <dt>Refresh 5</dt>
          <dd>archive</dd>
          <dt>Assign 6</dt>
          <dd>clear</dd>
          <dt>Reject 7</dt>
          <dd>cancel</dd>
          <dt>Assign 8</dt>
          <dd>delete</dd>
          <dt>Clear 9</dt>
          <dd>save</dd>
          <dt>Edit 10</dt>
          <dd>duplicate</dd>
          <dt>Save 11</dt>
          <dd>filter</dd>
          <dt>Cancel 12</dt>
          <dd>apply</dd>
          <dt>Archive 13</dt>
          <dd>delete</dd>
          <dt>Send 14</dt>
          <dd>save</dd>
          <dt>Download 15</dt>
          <dd>save</dd>
          <dt>Refresh 16</dt>
          <dd>download</dd>
          <dt>Edit 17</dt>
          <dd>refresh</dd>
          <dt>Cancel 18</dt>
          <dd>assign</dd>
          <dt>Export 19</dt>
          <dd>clear</dd>
          <dt>Clear 20</dt>
          <dd>approve</dd>
          <dt>Send 21</dt>
          <dd>save</dd>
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

export default connect(mapStateToProps, mapDispatchToProps)(ReportEditPage);
