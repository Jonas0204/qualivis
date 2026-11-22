import React from 'react';
import { connect } from 'react-redux';
import BasePage from '../../../shared/base/BasePage';
import { CommentItem } from '../../../shared/components/CommentItem';
import { Avatar } from '../../../ui/Avatar/Avatar';
import { Inline } from '../../../ui/Inline/Inline';
import { Stack } from '../../../ui/Stack/Stack';
import api from '../api';
import ReportDetailHeader from '../components/ReportDetailHeader';
import ReportFilters from '../components/ReportFilters';
import ReportStats from '../components/ReportStats';
import ReportTimeline from '../components/ReportTimeline';
import { REPORTS_PAGE_LOADED, REPORTS_PAGE_UNLOADED } from '../constants';
import ReportForm from '../forms/ReportForm';

class CreateReportPage extends BasePage {
  constructor(props) {
    super(props);
    this.state = { draft: '', open: false, query: '', page: 0 };
    this.handleClose = this.handleClose.bind(this);
    this.handleReset = this.handleReset.bind(this);
    this.handleSearch = this.handleSearch.bind(this);
  }

  componentDidMount() {
    this.props.onLoad();
  }

  componentWillUnmount() {
    this.props.onUnload();
  }

  getTitle() {
    return 'Create report page';
  }

  handleDraftChange = (event) => {
    this.setState({ draft: event.target.value });
  };

  handleClose() {
    this.setState({ open: false });
  }

  handleReset() {
    this.setState({ query: '', page: 0 });
  }

  handleOpen = () => {
    this.setState({ open: true });
  };

  renderEmpty() {
    return <p className="empty">Nothing here yet.</p>;
  }

  handleSearch(value) {
    this.setState({ query: value.trim(), page: 0 });
  }

  matchesQuery(text) {
    return text.toLowerCase().includes(this.state.query.toLowerCase());
  }

  render() {
    const { items, loading, error } = this.props;
    const { draft, open, query, page } = this.state;

    if (loading) {
      return null;
    }

    return (
      <div className="create-report-page">
        {items.map(item => (
          <ReportDetailHeader key={item.id} item={item} />
        ))}
        {items.map(item => (
          <ReportStats key={item.id} item={item} />
        ))}
        <ReportTimeline items={items} />
        <ReportForm />
        <ReportFilters />
        <Inline variant="ghost" />
        <Stack size="small" />
        <Avatar />
        <CommentItem />
        <input value={draft} onChange={this.handleDraftChange} />
        <button type="button" onClick={this.handleReset}>Reset</button>
        {this.renderEmpty()}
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

export default connect(mapStateToProps, mapDispatchToProps)(CreateReportPage);
