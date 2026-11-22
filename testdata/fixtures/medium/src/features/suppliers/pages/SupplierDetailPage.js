import React from 'react';
import { connect } from 'react-redux';
import BasePage from '../../../shared/base/BasePage';
import { Button } from '../../../ui/Button/Button';
import { Toolbar } from '../../../ui/Toolbar/Toolbar';
import api from '../api';
import SupplierDetailHeader from '../components/SupplierDetailHeader';
import SupplierFilters from '../components/SupplierFilters';
import SupplierSidebar from '../components/SupplierSidebar';
import SupplierTimeline from '../components/SupplierTimeline';
import SupplierToolbar from '../components/SupplierToolbar';
import { SUPPLIERS_PAGE_LOADED, SUPPLIERS_PAGE_UNLOADED } from '../constants';

class SupplierDetailPage extends BasePage {
  constructor(props) {
    super(props);
    this.state = { draft: '', sort: 'name', selected: null, query: '', page: 0, open: false };
    this.handleDraftChange = this.handleDraftChange.bind(this);
    this.handleSort = this.handleSort.bind(this);
    this.handleSelect = this.handleSelect.bind(this);
    this.handleReset = this.handleReset.bind(this);
    this.handleOpen = this.handleOpen.bind(this);
  }

  componentDidMount() {
    this.props.onLoad();
  }

  componentWillUnmount() {
    this.props.onUnload();
  }

  getTitle() {
    return 'Supplier detail page';
  }

  handleDraftChange(event) {
    this.setState({ draft: event.target.value });
  }

  canEdit(role) {
    return role === 'admin' || role === 'owner';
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

  handleSort(key) {
    this.setState(state => ({ sort: state.sort === key ? '-' + key : key }));
  }

  handleSelect(id) {
    this.setState({ selected: id });
  }

  handleReset() {
    this.setState({ query: '', page: 0 });
  }

  formatAmount(cents) {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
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

  computeTotal(values) {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  }

  handleOpen() {
    this.setState({ open: true });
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

  exportCsv(rows) {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  }

  handleClose = () => {
    this.setState({ open: false });
  };

  render() {
    const { items, loading, error } = this.props;
    const { draft, sort, selected, query, page, open } = this.state;

    if (loading) {
      return null;
    }

    return (
      <div className="supplier-detail-page">
        {items.map(item => (
          <SupplierSidebar key={item.id} item={item} />
        ))}
        <SupplierToolbar />
        <SupplierTimeline items={items} />
        <SupplierFilters />
        <SupplierDetailHeader item={items[0]} />
        <Toolbar />
        <Button>Filter</Button>
        <input value={draft} onChange={this.handleDraftChange} />
        <button type="button" onClick={() => this.handleSort('name')}>Sort: {sort}</button>
        <button type="button" onClick={() => this.handleSelect('first')}>Select</button>
        <button type="button" onClick={this.handleReset}>Reset</button>
        <strong>{this.formatAmount(129900)}</strong>
        <button type="button" onClick={this.handleOpen}>Open</button>
        <dl className="details">
          <dt>Download 1</dt>
          <dd>send</dd>
          <dt>Delete 2</dt>
          <dd>delete</dd>
          <dt>Print 3</dt>
          <dd>apply</dd>
          <dt>Save 4</dt>
          <dd>filter</dd>
          <dt>Delete 5</dt>
          <dd>print</dd>
          <dt>Clear 6</dt>
          <dd>delete</dd>
          <dt>Cancel 7</dt>
          <dd>assign</dd>
          <dt>Refresh 8</dt>
          <dd>reject</dd>
          <dt>Filter 9</dt>
          <dd>details</dd>
          <dt>Export 10</dt>
          <dd>apply</dd>
          <dt>Delete 11</dt>
          <dd>export</dd>
          <dt>Export 12</dt>
          <dd>import</dd>
          <dt>Delete 13</dt>
          <dd>archive</dd>
          <dt>Save 14</dt>
          <dd>save</dd>
          <dt>Refresh 15</dt>
          <dd>filter</dd>
          <dt>Filter 16</dt>
          <dd>clear</dd>
          <dt>Clear 17</dt>
          <dd>details</dd>
          <dt>Refresh 18</dt>
          <dd>duplicate</dd>
          <dt>Apply 19</dt>
          <dd>clear</dd>
          <dt>Archive 20</dt>
          <dd>download</dd>
          <dt>Refresh 21</dt>
          <dd>apply</dd>
          <dt>Details 22</dt>
          <dd>cancel</dd>
          <dt>Download 23</dt>
          <dd>refresh</dd>
          <dt>Clear 24</dt>
          <dd>assign</dd>
          <dt>Import 25</dt>
          <dd>share</dd>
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

export default connect(mapStateToProps, mapDispatchToProps)(SupplierDetailPage);
