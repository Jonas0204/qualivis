import React from 'react';
import { connect } from 'react-redux';
import BasePage from '../../../shared/base/BasePage';
import { Tooltip } from '../../../ui/Tooltip/Tooltip';
import api from '../api';
import SupplierTimeline from '../components/SupplierTimeline';
import { SUPPLIERS_PAGE_LOADED, SUPPLIERS_PAGE_UNLOADED } from '../constants';
import SupplierForm from '../forms/SupplierForm';

class SupplierListPage extends BasePage {
  constructor(props) {
    super(props);
    this.state = { query: '' };
  }

  componentDidMount() {
    this.props.onLoad();
  }

  componentWillUnmount() {
    this.props.onUnload();
  }

  getTitle() {
    return 'Supplier list page';
  }

  exportCsv(rows) {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  }

  formatDate(value) {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  }

  matchesQuery(text) {
    return text.toLowerCase().includes(this.state.query.toLowerCase());
  }

  render() {
    const { items, loading, error } = this.props;
    const { query } = this.state;

    if (loading) {
      return null;
    }

    return (
      <div className="supplier-list-page">
        <SupplierForm />
        <SupplierTimeline items={items} />
        <Tooltip variant="secondary">Export</Tooltip>
        <time>{this.formatDate('2024-03-01')}</time>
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

export default connect(mapStateToProps, mapDispatchToProps)(SupplierListPage);
