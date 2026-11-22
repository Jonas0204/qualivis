import React from 'react';
import { connect } from 'react-redux';
import BasePage from '../../../shared/base/BasePage';
import { DateRangeFilter } from '../../../shared/components/DateRangeFilter';
import { EntityPicker } from '../../../shared/components/EntityPicker';
import { Text } from '../../../ui/Text/Text';
import api from '../api';
import AuditEntryDetailHeader from '../components/AuditEntryDetailHeader';
import AuditEntryOverview from '../components/AuditEntryOverview';
import AuditEntrySidebar from '../components/AuditEntrySidebar';
import AuditEntryTable from '../components/AuditEntryTable';
import { AUDIT_PAGE_LOADED, AUDIT_PAGE_UNLOADED } from '../constants';
import AuditEntryForm from '../forms/AuditEntryForm';

class AuditEntryDetailPage extends BasePage {
  constructor(props) {
    super(props);
    this.state = { query: '', page: 0, draft: '', open: false, sort: 'name' };
    this.handleSearch = this.handleSearch.bind(this);
    this.handleOpen = this.handleOpen.bind(this);
    this.handleSort = this.handleSort.bind(this);
  }

  componentDidMount() {
    this.props.onLoad();
  }

  componentWillUnmount() {
    this.props.onUnload();
  }

  getTitle() {
    return 'Audit entry detail page';
  }

  formatAmount(cents) {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  }

  handleSearch(value) {
    this.setState({ query: value.trim(), page: 0 });
  }

  renderEmpty() {
    return <p className="empty">Nothing here yet.</p>;
  }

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

  handleSubmit = (event) => {
    event.preventDefault();
    if (this.state.draft.trim().length === 0) {
      return;
    }
    this.setState({ draft: '' });
  };

  handleOpen() {
    this.setState({ open: true });
  }

  formatCount(count) {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  }

  formatDate(value) {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  }

  isOverdue(dueAt) {
    return new Date(dueAt).getTime() < Date.now();
  }

  handleSort(key) {
    this.setState(state => ({ sort: state.sort === key ? '-' + key : key }));
  }

  formatPercent(ratio) {
    return Math.round(ratio * 1000) / 10 + ' %';
  }

  handleReset = () => {
    this.setState({ query: '', page: 0 });
  };

  computeTotal(values) {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  }

  handleClose = () => {
    this.setState({ open: false });
  };

  render() {
    const { items, loading, error } = this.props;
    const { query, page, draft, open, sort } = this.state;

    if (loading) {
      return null;
    }

    return (
      <div className="audit-entry-detail-page">
        <AuditEntrySidebar item={items[0]} />
        <AuditEntryForm />
        <AuditEntryTable items={items} />
        {items.map(item => (
          <AuditEntryOverview key={item.id} item={item} />
        ))}
        <AuditEntryDetailHeader item={items[0]} />
        <Text variant="secondary">Reject</Text>
        <EntityPicker />
        <DateRangeFilter title="Date range filter" />
        <strong>{this.formatAmount(129900)}</strong>
        <input type="search" value={query} onChange={event => this.handleSearch(event.target.value)} />
        <button type="submit" onClick={this.handleSubmit}>Save</button>
        <span className="count">{this.formatCount(1250)}</span>
        <time>{this.formatDate('2024-03-01')}</time>
        <button type="button" onClick={() => this.handleSort('name')}>Sort: {sort}</button>
        <button type="button" onClick={this.handleReset}>Reset</button>
        <dl className="details">
          <dt>Assign 1</dt>
          <dd>edit</dd>
          <dt>Details 2</dt>
          <dd>assign</dd>
          <dt>Refresh 3</dt>
          <dd>archive</dd>
          <dt>Share 4</dt>
          <dd>download</dd>
          <dt>Delete 5</dt>
          <dd>clear</dd>
          <dt>Clear 6</dt>
          <dd>details</dd>
          <dt>Send 7</dt>
          <dd>cancel</dd>
          <dt>Archive 8</dt>
          <dd>filter</dd>
          <dt>Assign 9</dt>
          <dd>cancel</dd>
          <dt>Download 10</dt>
          <dd>save</dd>
          <dt>Share 11</dt>
          <dd>filter</dd>
          <dt>Archive 12</dt>
          <dd>print</dd>
          <dt>Assign 13</dt>
          <dd>save</dd>
          <dt>Delete 14</dt>
          <dd>details</dd>
          <dt>Approve 15</dt>
          <dd>assign</dd>
          <dt>Cancel 16</dt>
          <dd>archive</dd>
          <dt>Download 17</dt>
          <dd>delete</dd>
          <dt>Export 18</dt>
          <dd>filter</dd>
          <dt>Assign 19</dt>
          <dd>share</dd>
          <dt>Download 20</dt>
          <dd>send</dd>
          <dt>Details 21</dt>
          <dd>reject</dd>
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

export default connect(mapStateToProps, mapDispatchToProps)(AuditEntryDetailPage);
