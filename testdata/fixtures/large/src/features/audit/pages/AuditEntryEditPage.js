import React from 'react';
import { connect } from 'react-redux';
import { DateLabel } from '../../../shared/components/DateLabel';
import { TrendIndicator } from '../../../shared/components/TrendIndicator';
import { Button } from '../../../ui/Button/Button';
import api from '../api';
import AuditEntryActivityPanel from '../components/AuditEntryActivityPanel';
import AuditEntryDetailHeader from '../components/AuditEntryDetailHeader';
import AuditEntryFilters from '../components/AuditEntryFilters';
import AuditEntryTable from '../components/AuditEntryTable';
import { AUDIT_PAGE_LOADED, AUDIT_PAGE_UNLOADED } from '../constants';

class AuditEntryEditPage extends React.Component {
  constructor(props) {
    super(props);
    this.state = { query: '', page: 0, sort: 'name' };
  }

  componentDidMount() {
    this.props.onLoad();
  }

  componentWillUnmount() {
    this.props.onUnload();
  }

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

  handleSort = (key) => {
    this.setState(state => ({ sort: state.sort === key ? '-' + key : key }));
  };

  groupByStatus(list) {
    const groups = {};
    for (const entry of list) {
      const key = entry.status || 'unknown';
      groups[key] = groups[key] || [];
      groups[key].push(entry);
    }
    return groups;
  }

  handleNextPage = () => {
    this.setState(state => ({ page: state.page + 1 }));
  };

  renderCount(count) {
    return <span className="badge">{count}</span>;
  }

  matchesQuery(text) {
    return text.toLowerCase().includes(this.state.query.toLowerCase());
  }

  render() {
    const { items, loading, error } = this.props;
    const { query, page, sort } = this.state;

    if (loading) {
      return null;
    }

    return (
      <div className="audit-entry-edit-page">
        {items.map(item => (
          <AuditEntryDetailHeader key={item.id} item={item} />
        ))}
        <AuditEntryFilters />
        <AuditEntryTable items={items} />
        <AuditEntryActivityPanel items={items} />
        <Button>Share</Button>
        <DateLabel />
        <TrendIndicator />
        <button type="button" onClick={() => this.handleSort('name')}>Sort: {sort}</button>
        <button type="button" onClick={this.handleNextPage}>Next</button>
        {this.renderCount(3)}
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

export default connect(mapStateToProps, mapDispatchToProps)(AuditEntryEditPage);
