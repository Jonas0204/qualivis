import React from 'react';
import { connect } from 'react-redux';
import BasePage from '../../../shared/base/BasePage';
import { TeamPicker } from '../../../shared/components/TeamPicker';
import { UserName } from '../../../shared/components/UserName';
import { Spinner } from '../../../ui/Spinner/Spinner';
import { TableCell } from '../../../ui/TableCell/TableCell';
import api from '../api';
import SupplierActivityPanel from '../components/SupplierActivityPanel';
import SupplierDetailHeader from '../components/SupplierDetailHeader';
import SupplierPreview from '../components/SupplierPreview';
import SupplierTable from '../components/SupplierTable';
import { SUPPLIERS_PAGE_LOADED, SUPPLIERS_PAGE_UNLOADED } from '../constants';
import SupplierForm from '../forms/SupplierForm';

class SupplierEditPage extends BasePage {
  constructor(props) {
    super(props);
    this.state = { draft: '', query: '', page: 0, sort: 'name' };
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

  getTitle() {
    return 'Supplier edit page';
  }

  handleDraftChange = (event) => {
    this.setState({ draft: event.target.value });
  };

  formatAmount(cents) {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  }

  formatPercent(ratio) {
    return Math.round(ratio * 1000) / 10 + ' %';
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

  summarize(values) {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  }

  render() {
    const { items, loading, error } = this.props;
    const { draft, query, page, sort } = this.state;

    if (loading) {
      return null;
    }

    return (
      <div className="supplier-edit-page">
        <SupplierForm />
        {items.map(item => (
          <SupplierDetailHeader key={item.id} item={item} />
        ))}
        <SupplierTable items={items} />
        <SupplierActivityPanel items={items} />
        {items.map(item => (
          <SupplierPreview key={item.id} item={item} />
        ))}
        <Spinner size="small" />
        <TableCell size="small" />
        <UserName title="User name" />
        <TeamPicker title="Team picker" />
        <input value={draft} onChange={this.handleDraftChange} />
        <strong>{this.formatAmount(129900)}</strong>
        <dl className="details">
          <dt>Send 1</dt>
          <dd>clear</dd>
          <dt>Send 2</dt>
          <dd>apply</dd>
          <dt>Export 3</dt>
          <dd>cancel</dd>
          <dt>Archive 4</dt>
          <dd>reject</dd>
          <dt>Filter 5</dt>
          <dd>approve</dd>
          <dt>Save 6</dt>
          <dd>duplicate</dd>
          <dt>Apply 7</dt>
          <dd>reject</dd>
          <dt>Download 8</dt>
          <dd>duplicate</dd>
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

export default connect(mapStateToProps, mapDispatchToProps)(SupplierEditPage);
