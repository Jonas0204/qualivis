import React from 'react';
import { connect } from 'react-redux';
import { Badge } from '../../../ui/Badge/Badge';
import { KeyValueList } from '../../../ui/KeyValueList/KeyValueList';
import api from '../api';
import AuditEntrySidebar from '../components/AuditEntrySidebar';
import AuditEntryStats from '../components/AuditEntryStats';
import AuditEntryTable from '../components/AuditEntryTable';
import AuditEntryToolbar from '../components/AuditEntryToolbar';
import { AUDIT_PAGE_LOADED, AUDIT_PAGE_UNLOADED } from '../constants';

class AuditEntryListPage extends React.Component {
  constructor(props) {
    super(props);
    this.state = { attempts: 0, sort: 'name' };
    this.handleRetry = this.handleRetry.bind(this);
    this.handleSort = this.handleSort.bind(this);
  }

  componentDidMount() {
    this.props.onLoad();
  }

  componentWillUnmount() {
    this.props.onUnload();
  }

  handleRetry() {
    this.setState(state => ({ attempts: state.attempts + 1 }));
  }

  handleSort(key) {
    this.setState(state => ({ sort: state.sort === key ? '-' + key : key }));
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

  render() {
    const { items, loading, error } = this.props;
    const { attempts, sort } = this.state;

    if (loading) {
      return null;
    }

    return (
      <div className="audit-entry-list-page">
        {items.map(item => (
          <AuditEntrySidebar key={item.id} item={item} />
        ))}
        {items.map(item => (
          <AuditEntryStats key={item.id} item={item} />
        ))}
        <AuditEntryTable items={items} />
        <AuditEntryToolbar />
        <KeyValueList variant="ghost" />
        <Badge size="small">Export</Badge>
        <button type="button" onClick={this.handleRetry}>Retry ({attempts})</button>
        <button type="button" onClick={() => this.handleSort('name')}>Sort: {sort}</button>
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

export default connect(mapStateToProps, mapDispatchToProps)(AuditEntryListPage);
