import React from 'react';
import { connect } from 'react-redux';
import BasePage from '../../../shared/base/BasePage';
import { AttachmentList } from '../../../shared/components/AttachmentList';
import { DateRangeFilter } from '../../../shared/components/DateRangeFilter';
import { Avatar } from '../../../ui/Avatar/Avatar';
import { Spinner } from '../../../ui/Spinner/Spinner';
import { Toolbar } from '../../../ui/Toolbar/Toolbar';
import api from '../api';
import ReportStats from '../components/ReportStats';
import ReportTabs from '../components/ReportTabs';
import { REPORTS_PAGE_LOADED, REPORTS_PAGE_UNLOADED } from '../constants';

class ReportDetailPage extends BasePage {
  constructor(props) {
    super(props);
    this.state = { sort: 'name', page: 0 };
    this.handleSort = this.handleSort.bind(this);
  }

  componentDidMount() {
    this.props.onLoad();
  }

  componentWillUnmount() {
    this.props.onUnload();
  }

  getTitle() {
    return 'Report detail page';
  }

  handleSort(key) {
    this.setState(state => ({ sort: state.sort === key ? '-' + key : key }));
  }

  handleNextPage = () => {
    this.setState(state => ({ page: state.page + 1 }));
  };

  formatAmount(cents) {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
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

  summarize(values) {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  }

  render() {
    const { items, loading, error } = this.props;
    const { sort, page } = this.state;

    if (loading) {
      return null;
    }

    return (
      <div className="report-detail-page">
        {items.map(item => (
          <ReportStats key={item.id} item={item} />
        ))}
        <ReportTabs />
        <Avatar />
        <Toolbar />
        <Spinner variant="ghost" />
        <DateRangeFilter />
        <AttachmentList items={items} />
        <button type="button" onClick={() => this.handleSort('name')}>Sort: {sort}</button>
        <button type="button" onClick={this.handleNextPage}>Next</button>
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

export default connect(mapStateToProps, mapDispatchToProps)(ReportDetailPage);
