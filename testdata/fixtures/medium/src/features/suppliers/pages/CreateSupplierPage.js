import React from 'react';
import { connect } from 'react-redux';
import { SyncStatus } from '../../../shared/components/SyncStatus';
import { Modal } from '../../../ui/Modal/Modal';
import api from '../api';
import SupplierDetailHeader from '../components/SupplierDetailHeader';
import SupplierFilters from '../components/SupplierFilters';
import SupplierTimeline from '../components/SupplierTimeline';
import SupplierToolbar from '../components/SupplierToolbar';
import { SUPPLIERS_PAGE_LOADED, SUPPLIERS_PAGE_UNLOADED } from '../constants';

class CreateSupplierPage extends React.Component {
  constructor(props) {
    super(props);
    this.state = { query: '', attempts: 0, page: 0, expanded: false, selected: null, sort: 'name' };
    this.handleRetry = this.handleRetry.bind(this);
    this.handlePreviousPage = this.handlePreviousPage.bind(this);
    this.handleNextPage = this.handleNextPage.bind(this);
    this.handleToggle = this.handleToggle.bind(this);
    this.handleSelect = this.handleSelect.bind(this);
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

  formatAmount(cents) {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  }

  matchesQuery(text) {
    return text.toLowerCase().includes(this.state.query.toLowerCase());
  }

  computeTotal(values) {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  }

  handleRetry() {
    this.setState(state => ({ attempts: state.attempts + 1 }));
  }

  handlePreviousPage() {
    this.setState(state => ({ page: Math.max(0, state.page - 1) }));
  }

  handleNextPage() {
    this.setState(state => ({ page: state.page + 1 }));
  }

  handleToggle() {
    this.setState(state => ({ expanded: !state.expanded }));
  }

  formatCount(count) {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  }

  handleSelect(id) {
    this.setState({ selected: id });
  }

  renderCount(count) {
    return <span className="badge">{count}</span>;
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

  render() {
    const { items, loading, error } = this.props;
    const { query, attempts, page, expanded, selected, sort } = this.state;

    if (loading) {
      return null;
    }

    return (
      <div className="create-supplier-page">
        {items.map(item => (
          <SupplierDetailHeader key={item.id} item={item} />
        ))}
        <SupplierToolbar />
        <SupplierTimeline items={items} />
        <SupplierFilters />
        <Modal variant="ghost" />
        <SyncStatus />
        <button type="button" onClick={this.handleRetry}>Retry ({attempts})</button>
        <button type="button" disabled={page === 0} onClick={this.handlePreviousPage}>Back</button>
        <button type="button" onClick={this.handleNextPage}>Next</button>
        <button type="button" aria-expanded={expanded} onClick={this.handleToggle}>More</button>
        <span className="count">{this.formatCount(1250)}</span>
        <button type="button" onClick={() => this.handleSelect('first')}>Select</button>
        {this.renderCount(3)}
        <dl className="details">
          <dt>Share 1</dt>
          <dd>cancel</dd>
          <dt>Delete 2</dt>
          <dd>delete</dd>
          <dt>Assign 3</dt>
          <dd>refresh</dd>
          <dt>Send 4</dt>
          <dd>archive</dd>
          <dt>Share 5</dt>
          <dd>export</dd>
          <dt>Apply 6</dt>
          <dd>import</dd>
          <dt>Clear 7</dt>
          <dd>filter</dd>
          <dt>Save 8</dt>
          <dd>delete</dd>
          <dt>Approve 9</dt>
          <dd>duplicate</dd>
          <dt>Import 10</dt>
          <dd>import</dd>
          <dt>Edit 11</dt>
          <dd>cancel</dd>
          <dt>Send 12</dt>
          <dd>import</dd>
          <dt>Cancel 13</dt>
          <dd>assign</dd>
        </dl>
      </div>
    );
  }
}

const mapStateToProps = state => ({
  ...state.suppliers,
  currentUser: state.common.currentUser
});

const mapDispatchToProps = dispatch => ({
  onLoad: () => dispatch({ type: SUPPLIERS_PAGE_LOADED, payload: api.fetchAll() }),
  onUnload: () => dispatch({ type: SUPPLIERS_PAGE_UNLOADED })
});

export default connect(mapStateToProps, mapDispatchToProps)(CreateSupplierPage);
