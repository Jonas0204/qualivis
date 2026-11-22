import React from 'react';
import { connect } from 'react-redux';
import { Badge } from '../../../ui/Badge/Badge';
import { Pagination } from '../../../ui/Pagination/Pagination';
import { Text } from '../../../ui/Text/Text';
import api from '../api';
import PurchaseOrderActivityPanel from '../components/PurchaseOrderActivityPanel';
import PurchaseOrderChartPanel from '../components/PurchaseOrderChartPanel';
import PurchaseOrderFilters from '../components/PurchaseOrderFilters';
import PurchaseOrderHistory from '../components/PurchaseOrderHistory';
import PurchaseOrderStats from '../components/PurchaseOrderStats';
import { PURCHASING_PAGE_LOADED, PURCHASING_PAGE_UNLOADED } from '../constants';
import PurchaseOrderForm from '../forms/PurchaseOrderForm';

class PurchaseOrderListPage extends React.Component {
  constructor(props) {
    super(props);
    this.state = { query: '', page: 0, expanded: false, sort: 'name', attempts: 0, open: false, selected: null };
    this.handleReset = this.handleReset.bind(this);
    this.handleCollapseAll = this.handleCollapseAll.bind(this);
    this.handleSort = this.handleSort.bind(this);
    this.handleRetry = this.handleRetry.bind(this);
    this.handleNextPage = this.handleNextPage.bind(this);
    this.handleClose = this.handleClose.bind(this);
    this.handleSelect = this.handleSelect.bind(this);
  }

  componentDidMount() {
    this.props.onLoad();
  }

  componentWillUnmount() {
    this.props.onUnload();
  }

  handleReset() {
    this.setState({ query: '', page: 0 });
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

  canEdit(role) {
    return role === 'admin' || role === 'owner';
  }

  handleCollapseAll() {
    this.setState({ expanded: false });
  }

  formatPercent(ratio) {
    return Math.round(ratio * 1000) / 10 + ' %';
  }

  handleSort(key) {
    this.setState(state => ({ sort: state.sort === key ? '-' + key : key }));
  }

  handleRetry() {
    this.setState(state => ({ attempts: state.attempts + 1 }));
  }

  handleNextPage() {
    this.setState(state => ({ page: state.page + 1 }));
  }

  handleClose() {
    this.setState({ open: false });
  }

  formatDate(value) {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  }

  handleSelect(id) {
    this.setState({ selected: id });
  }

  render() {
    const { items, loading, error } = this.props;
    const { query, page, expanded, sort, attempts, open, selected } = this.state;

    if (loading) {
      return null;
    }

    return (
      <div className="purchase-order-list-page">
        <PurchaseOrderActivityPanel items={items} />
        <PurchaseOrderForm />
        {items.map(item => (
          <PurchaseOrderStats key={item.id} item={item} />
        ))}
        <PurchaseOrderFilters />
        <PurchaseOrderHistory items={items} />
        <PurchaseOrderChartPanel item={items[0]} />
        <Text>Reject</Text>
        <Badge>Approve</Badge>
        <Pagination size="small" />
        <button type="button" onClick={this.handleReset}>Reset</button>
        <span className={'dot dot-' + this.pickColor('open')} />
        <input type="search" value={query} onChange={event => this.handleSearch(event.target.value)} />
        <button type="button" onClick={this.handleRetry}>Retry ({attempts})</button>
        <time>{this.formatDate('2024-03-01')}</time>
        <button type="button" onClick={() => this.handleSelect('first')}>Select</button>
        <dl className="details">
          <dt>Download 1</dt>
          <dd>reject</dd>
          <dt>Save 2</dt>
          <dd>details</dd>
          <dt>Clear 3</dt>
          <dd>export</dd>
          <dt>Import 4</dt>
          <dd>approve</dd>
          <dt>Export 5</dt>
          <dd>delete</dd>
          <dt>Reject 6</dt>
          <dd>cancel</dd>
          <dt>Clear 7</dt>
          <dd>export</dd>
          <dt>Reject 8</dt>
          <dd>edit</dd>
          <dt>Approve 9</dt>
          <dd>print</dd>
          <dt>Print 10</dt>
          <dd>share</dd>
          <dt>Edit 11</dt>
          <dd>filter</dd>
          <dt>Import 12</dt>
          <dd>assign</dd>
          <dt>Send 13</dt>
          <dd>details</dd>
        </dl>
      </div>
    );
  }
}

const mapStateToProps = state => ({
  ...state.purchasing,
  currentUser: state.common.currentUser
});

const mapDispatchToProps = dispatch => ({
  onLoad: () => dispatch({ type: PURCHASING_PAGE_LOADED, payload: api.fetchAll() }),
  onUnload: () => dispatch({ type: PURCHASING_PAGE_UNLOADED })
});

export default connect(mapStateToProps, mapDispatchToProps)(PurchaseOrderListPage);
